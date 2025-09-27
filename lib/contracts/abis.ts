// Contract ABIs for CryptoDraw smart contracts

export const DRAW_ENGINE_ABI = [
  // View functions
  "function getDraw(uint256 _drawId) external view returns (uint256 drawId, address creator, string memory prizeName, string memory prizeDescription, uint256 entryFeeWei, uint256 maxEntries, uint256 startTime, uint256 endTime, address winner, uint8 status, address nftContract, uint256 nftTokenId, uint256 participantCount)",
  "function getParticipants(uint256 _drawId) external view returns (address[] memory)",
  "function getActiveDrawIds() external view returns (uint256[] memory)",
  "function draws(uint256) external view returns (uint256 drawId, address creator, string memory prizeName, string memory prizeDescription, uint256 entryFeeWei, uint256 maxEntries, uint256 startTime, uint256 endTime, address winner, uint8 status, address registeredIpNftContract, uint256 registeredIpNftTokenId)",

  // Write functions
  "function createDraw(string memory _prizeName, string memory _prizeDescription, uint256 _entryFeeWei, uint256 _maxEntries, uint256 _durationHours, address _nftContract, uint256 _nftTokenId) external returns (uint256)",
  "function enterDraw(uint256 _drawId) external payable",
  "function selectWinner(uint256 _drawId) external",
  "function cancelDraw(uint256 _drawId) external",

  // Events
  "event DrawCreated(uint256 indexed drawId, address indexed creator, string prizeName, uint256 entryFeeWei, uint256 maxEntries, uint256 endTime)",
  "event ParticipantEntered(uint256 indexed drawId, address indexed participant, uint256 entryFeeWei)",
  "event WinnerSelected(uint256 indexed drawId, address indexed winner, uint256 randomNumber)",
  "event DrawCancelled(uint256 indexed drawId)",
] as const;

export const CRYPTO_DRAW_NFT_ABI = [
  // ERC721 standard
  "function balanceOf(address owner) external view returns (uint256)",
  "function ownerOf(uint256 tokenId) external view returns (address)",
  "function tokenURI(uint256 tokenId) external view returns (string memory)",
  "function approve(address to, uint256 tokenId) external",
  "function getApproved(uint256 tokenId) external view returns (address)",
  "function setApprovalForAll(address operator, bool approved) external",
  "function isApprovedForAll(address owner, address operator) external view returns (bool)",
  "function transferFrom(address from, address to, uint256 tokenId) external",
  "function safeTransferFrom(address from, address to, uint256 tokenId) external",
  "function safeTransferFrom(address from, address to, uint256 tokenId, bytes calldata data) external",

  // Custom functions
  "function registerIP(string memory _title, string memory _description, string memory _imageUrl, string memory _metadataURI) external returns (uint256)",
  "function associateWithDraw(uint256 _tokenId, uint256 _drawId) external",
  "function getIPMetadata(uint256 _tokenId) external view returns (string memory title, string memory description, string memory imageUrl, address creator, uint256 createdAt, uint256 drawId)",
  "function getTokensByOwner(address _owner) external view returns (uint256[] memory)",
  "function getTokensByCreator(address _creator) external view returns (uint256[] memory)",
  "function updateTokenURI(uint256 _tokenId, string memory _newURI) external",
  "function burnIP(uint256 _tokenId) external",

  // Events
  "event IPRegistered(uint256 indexed tokenId, address indexed creator, string title, string imageUrl)",
  "event IPAssociatedWithDraw(uint256 indexed tokenId, uint256 indexed drawId)",
] as const;

