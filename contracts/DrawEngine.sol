// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title DrawEngine
 * @dev Smart contract for managing blockchain-verified draws
 * @notice This contract handles draw creation, participant registration, and winner selection
 */
contract DrawEngine is Ownable, ReentrancyGuard {
    using Counters for Counters.Counter;

    Counters.Counter private _drawIds;

    struct Draw {
        uint256 drawId;
        address creator;
        string prizeName;
        string prizeDescription;
        uint256 entryFeeWei;
        uint256 maxEntries;
        uint256 startTime;
        uint256 endTime;
        address winner;
        DrawStatus status;
        address registeredIpNftContract;
        uint256 registeredIpNftTokenId;
        uint256 participantCount;
        mapping(uint256 => address) participants;
        mapping(address => bool) hasEntered;
    }

    enum DrawStatus {
        Active,
        Completed,
        Cancelled
    }

    // Events
    event DrawCreated(
        uint256 indexed drawId,
        address indexed creator,
        string prizeName,
        uint256 entryFeeWei,
        uint256 maxEntries,
        uint256 endTime
    );

    event ParticipantEntered(
        uint256 indexed drawId,
        address indexed participant,
        uint256 entryFeeWei
    );

    event WinnerSelected(
        uint256 indexed drawId,
        address indexed winner,
        uint256 randomNumber
    );

    event DrawCancelled(uint256 indexed drawId);

    // State variables
    mapping(uint256 => Draw) public draws;
    uint256[] public activeDrawIds;

    // Constants
    uint256 public constant PLATFORM_FEE_PERCENTAGE = 10; // 10% platform fee
    address public platformWallet;

    constructor(address _platformWallet) {
        require(_platformWallet != address(0), "Invalid platform wallet");
        platformWallet = _platformWallet;
    }

    /**
     * @dev Creates a new draw
     * @param _prizeName Name of the prize
     * @param _prizeDescription Description of the prize
     * @param _entryFeeWei Entry fee in wei
     * @param _maxEntries Maximum number of entries
     * @param _durationHours Duration of the draw in hours
     * @param _nftContract Address of the NFT contract (optional)
     * @param _nftTokenId Token ID of the registered IP NFT (optional)
     */
    function createDraw(
        string memory _prizeName,
        string memory _prizeDescription,
        uint256 _entryFeeWei,
        uint256 _maxEntries,
        uint256 _durationHours,
        address _nftContract,
        uint256 _nftTokenId
    ) external returns (uint256) {
        require(bytes(_prizeName).length > 0, "Prize name required");
        require(_maxEntries > 0, "Max entries must be > 0");
        require(_durationHours > 0, "Duration must be > 0");
        require(_durationHours <= 8760, "Duration too long (max 1 year)");

        _drawIds.increment();
        uint256 drawId = _drawIds.current();

        Draw storage newDraw = draws[drawId];
        newDraw.drawId = drawId;
        newDraw.creator = msg.sender;
        newDraw.prizeName = _prizeName;
        newDraw.prizeDescription = _prizeDescription;
        newDraw.entryFeeWei = _entryFeeWei;
        newDraw.maxEntries = _maxEntries;
        newDraw.startTime = block.timestamp;
        newDraw.endTime = block.timestamp + (_durationHours * 1 hours);
        newDraw.status = DrawStatus.Active;
        newDraw.registeredIpNftContract = _nftContract;
        newDraw.registeredIpNftTokenId = _nftTokenId;

        activeDrawIds.push(drawId);

        emit DrawCreated(
            drawId,
            msg.sender,
            _prizeName,
            _entryFeeWei,
            _maxEntries,
            newDraw.endTime
        );

        return drawId;
    }

    /**
     * @dev Allows users to enter a draw
     * @param _drawId ID of the draw to enter
     */
    function enterDraw(uint256 _drawId) external payable nonReentrant {
        Draw storage draw = draws[_drawId];
        require(draw.drawId != 0, "Draw does not exist");
        require(draw.status == DrawStatus.Active, "Draw not active");
        require(block.timestamp < draw.endTime, "Draw has ended");
        require(draw.participantCount < draw.maxEntries, "Draw is full");
        require(!draw.hasEntered[msg.sender], "Already entered");
        require(msg.value == draw.entryFeeWei, "Incorrect entry fee");

        draw.participants[draw.participantCount] = msg.sender;
        draw.hasEntered[msg.sender] = true;
        draw.participantCount++;

        emit ParticipantEntered(_drawId, msg.sender, msg.value);
    }

    /**
     * @dev Selects a winner for a completed draw using block-based randomness
     * @param _drawId ID of the draw
     * @notice In production, this should use a proper VRF oracle
     */
    function selectWinner(uint256 _drawId) external {
        Draw storage draw = draws[_drawId];
        require(draw.drawId != 0, "Draw does not exist");
        require(draw.status == DrawStatus.Active, "Draw not active");
        require(draw.creator == msg.sender || owner() == msg.sender, "Not authorized");
        require(block.timestamp >= draw.endTime, "Draw not ended");
        require(draw.participantCount > 0, "No participants");

        // Simple block-based randomness (upgrade to VRF in production)
        uint256 randomNumber = uint256(
            keccak256(
                abi.encodePacked(
                    block.timestamp,
                    block.difficulty,
                    draw.participantCount,
                    _drawId
                )
            )
        );

        uint256 winnerIndex = randomNumber % draw.participantCount;
        address winner = draw.participants[winnerIndex];

        draw.winner = winner;
        draw.status = DrawStatus.Completed;

        // Distribute fees
        uint256 platformFee = (draw.entryFeeWei * draw.participantCount * PLATFORM_FEE_PERCENTAGE) / 100;
        uint256 creatorShare = (draw.entryFeeWei * draw.participantCount) - platformFee;

        // Transfer platform fee
        if (platformFee > 0) {
            payable(platformWallet).transfer(platformFee);
        }

        // Transfer creator share
        if (creatorShare > 0) {
            payable(draw.creator).transfer(creatorShare);
        }

        emit WinnerSelected(_drawId, winner, randomNumber);
    }

    /**
     * @dev Cancels a draw (only by creator or owner)
     * @param _drawId ID of the draw to cancel
     */
    function cancelDraw(uint256 _drawId) external {
        Draw storage draw = draws[_drawId];
        require(draw.drawId != 0, "Draw does not exist");
        require(draw.status == DrawStatus.Active, "Draw not active");
        require(draw.creator == msg.sender || owner() == msg.sender, "Not authorized");

        draw.status = DrawStatus.Cancelled;

        // Refund participants
        for (uint256 i = 0; i < draw.participantCount; i++) {
            payable(draw.participants[i]).transfer(draw.entryFeeWei);
        }

        emit DrawCancelled(_drawId);
    }

    /**
     * @dev Gets draw information
     * @param _drawId ID of the draw
     */
    function getDraw(uint256 _drawId) external view returns (
        uint256 drawId,
        address creator,
        string memory prizeName,
        string memory prizeDescription,
        uint256 entryFeeWei,
        uint256 maxEntries,
        uint256 startTime,
        uint256 endTime,
        address winner,
        DrawStatus status,
        address nftContract,
        uint256 nftTokenId,
        uint256 participantCount
    ) {
        Draw storage draw = draws[_drawId];
        require(draw.drawId != 0, "Draw does not exist");

        return (
            draw.drawId,
            draw.creator,
            draw.prizeName,
            draw.prizeDescription,
            draw.entryFeeWei,
            draw.maxEntries,
            draw.startTime,
            draw.endTime,
            draw.winner,
            draw.status,
            draw.registeredIpNftContract,
            draw.registeredIpNftTokenId,
            draw.participantCount
        );
    }

    /**
     * @dev Gets participants for a draw
     * @param _drawId ID of the draw
     */
    function getParticipants(uint256 _drawId) external view returns (address[] memory) {
        Draw storage draw = draws[_drawId];
        require(draw.drawId != 0, "Draw does not exist");

        address[] memory participants = new address[](draw.participantCount);
        for (uint256 i = 0; i < draw.participantCount; i++) {
            participants[i] = draw.participants[i];
        }

        return participants;
    }

    /**
     * @dev Gets active draw IDs
     */
    function getActiveDrawIds() external view returns (uint256[] memory) {
        return activeDrawIds;
    }

    /**
     * @dev Updates platform wallet address (only owner)
     */
    function updatePlatformWallet(address _newWallet) external onlyOwner {
        require(_newWallet != address(0), "Invalid wallet address");
        platformWallet = _newWallet;
    }

    /**
     * @dev Emergency withdrawal function (only owner)
     */
    function emergencyWithdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}

