// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title CryptoDrawNFT
 * @dev ERC-721 contract for registering creator IP as NFTs
 * @notice This contract allows creators to mint NFTs representing their digital creations
 */
contract CryptoDrawNFT is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;

    Counters.Counter private _tokenIds;

    struct IPMetadata {
        string title;
        string description;
        string imageUrl;
        address creator;
        uint256 createdAt;
        uint256 drawId; // Associated draw ID (0 if not associated)
    }

    // Mapping from token ID to IP metadata
    mapping(uint256 => IPMetadata) public ipMetadata;

    // Events
    event IPRegistered(
        uint256 indexed tokenId,
        address indexed creator,
        string title,
        string imageUrl
    );

    event IPAssociatedWithDraw(
        uint256 indexed tokenId,
        uint256 indexed drawId
    );

    constructor() ERC721("CryptoDraw IP", "CDIP") {}

    /**
     * @dev Mints a new IP NFT
     * @param _title Title of the creation
     * @param _description Description of the creation
     * @param _imageUrl IPFS or HTTP URL to the image
     * @param _metadataURI Full metadata URI for the NFT
     */
    function registerIP(
        string memory _title,
        string memory _description,
        string memory _imageUrl,
        string memory _metadataURI
    ) external returns (uint256) {
        require(bytes(_title).length > 0, "Title required");
        require(bytes(_imageUrl).length > 0, "Image URL required");

        _tokenIds.increment();
        uint256 tokenId = _tokenIds.current();

        _mint(msg.sender, tokenId);
        _setTokenURI(tokenId, _metadataURI);

        ipMetadata[tokenId] = IPMetadata({
            title: _title,
            description: _description,
            imageUrl: _imageUrl,
            creator: msg.sender,
            createdAt: block.timestamp,
            drawId: 0
        });

        emit IPRegistered(tokenId, msg.sender, _title, _imageUrl);

        return tokenId;
    }

    /**
     * @dev Associates an IP NFT with a draw
     * @param _tokenId Token ID of the IP NFT
     * @param _drawId ID of the draw
     */
    function associateWithDraw(uint256 _tokenId, uint256 _drawId) external {
        require(ownerOf(_tokenId) == msg.sender, "Not token owner");
        require(ipMetadata[_tokenId].creator == msg.sender, "Not creator");

        ipMetadata[_tokenId].drawId = _drawId;

        emit IPAssociatedWithDraw(_tokenId, _drawId);
    }

    /**
     * @dev Gets IP metadata for a token
     * @param _tokenId Token ID
     */
    function getIPMetadata(uint256 _tokenId) external view returns (
        string memory title,
        string memory description,
        string memory imageUrl,
        address creator,
        uint256 createdAt,
        uint256 drawId
    ) {
        require(_exists(_tokenId), "Token does not exist");

        IPMetadata memory metadata = ipMetadata[_tokenId];
        return (
            metadata.title,
            metadata.description,
            metadata.imageUrl,
            metadata.creator,
            metadata.createdAt,
            metadata.drawId
        );
    }

    /**
     * @dev Gets all tokens owned by an address
     * @param _owner Address to query
     */
    function getTokensByOwner(address _owner) external view returns (uint256[] memory) {
        uint256 tokenCount = balanceOf(_owner);
        uint256[] memory tokenIds = new uint256[](tokenCount);

        uint256 index = 0;
        for (uint256 i = 1; i <= _tokenIds.current(); i++) {
            if (ownerOf(i) == _owner) {
                tokenIds[index] = i;
                index++;
            }
        }

        return tokenIds;
    }

    /**
     * @dev Gets all IP NFTs created by an address
     * @param _creator Address to query
     */
    function getTokensByCreator(address _creator) external view returns (uint256[] memory) {
        uint256 totalTokens = _tokenIds.current();
        uint256[] memory tempTokens = new uint256[](totalTokens);
        uint256 count = 0;

        for (uint256 i = 1; i <= totalTokens; i++) {
            if (ipMetadata[i].creator == _creator) {
                tempTokens[count] = i;
                count++;
            }
        }

        // Copy to properly sized array
        uint256[] memory creatorTokens = new uint256[](count);
        for (uint256 i = 0; i < count; i++) {
            creatorTokens[i] = tempTokens[i];
        }

        return creatorTokens;
    }

    /**
     * @dev Updates token metadata URI (only by token owner)
     * @param _tokenId Token ID
     * @param _newURI New metadata URI
     */
    function updateTokenURI(uint256 _tokenId, string memory _newURI) external {
        require(ownerOf(_tokenId) == msg.sender, "Not token owner");
        _setTokenURI(_tokenId, _newURI);
    }

    /**
     * @dev Burns a token (only by token owner)
     * @param _tokenId Token ID to burn
     */
    function burnIP(uint256 _tokenId) external {
        require(ownerOf(_tokenId) == msg.sender, "Not token owner");
        _burn(_tokenId);
        delete ipMetadata[_tokenId];
    }

    // Override functions required by Solidity
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }
}

