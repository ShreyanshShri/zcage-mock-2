// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Base64.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract ZCageNFT is ERC721, Ownable {
    uint256 private _currentTokenId = 0;
    
    mapping(uint256 => bool) public ageVerified;
    mapping(uint256 => string) public nationality;
    mapping(uint256 => uint256) public verificationTime;
    mapping(uint256 => string) public tokenDescription;
    mapping(address => uint256) public userTokens;
    
    // GitHub hosted NFT image URL
    string private constant NFT_IMAGE_URL = "https://raw.githubusercontent.com/ShreyanshShri/mini-projects/main/ChatGPT%20Image%20Oct%204,%202025,%2001_49_01%20PM.png";
    
    event IdentityVerified(
        address indexed user,
        uint256 indexed tokenId,
        bool ageVerified,
        string nationality,
        string description
    );
    
    constructor() ERC721("ZCage Identity", "ZCAGE") Ownable(msg.sender) {}
    
    function mintVerificationNFT(
        address to,
        bool _ageVerified,
        string memory _nationality,
        string memory _description
    ) public onlyOwner returns (uint256) {
        require(userTokens[to] == 0, "User already verified");
        
        _currentTokenId++;
        uint256 newTokenId = _currentTokenId;
        
        _mint(to, newTokenId);
        
        ageVerified[newTokenId] = _ageVerified;
        nationality[newTokenId] = _nationality;
        tokenDescription[newTokenId] = _description;
        verificationTime[newTokenId] = block.timestamp;
        userTokens[to] = newTokenId;
        
        emit IdentityVerified(to, newTokenId, _ageVerified, _nationality, _description);
        
        return newTokenId;
    }
    
    function getUserToken(address user) public view returns (uint256) {
        return userTokens[user];
    }
    
    function isUserVerified(address user) public view returns (bool) {
        uint256 tokenId = userTokens[user];
        return tokenId > 0 && _ownerOf(tokenId) == user;
    }
    
    function getCurrentTokenId() public view returns (uint256) {
        return _currentTokenId;
    }
    
    // Returns properly formatted metadata JSON URL using OpenZeppelin Base64
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        
        // Build JSON metadata
        bytes memory json = abi.encodePacked(
            '{"name":"ZCage Identity #', Strings.toString(tokenId), '",',
            '"description":"', tokenDescription[tokenId], '",',
            '"image":"', NFT_IMAGE_URL, '",',
            '"attributes":[',
                '{"trait_type":"Age Verified","value":"', ageVerified[tokenId] ? 'true' : 'false', '"},',
                '{"trait_type":"Nationality","value":"', nationality[tokenId], '"},',
                '{"trait_type":"Verification Time","value":"', Strings.toString(verificationTime[tokenId]), '"}',
            ']}'
        );
        
        // Return data URI with base64 encoded JSON using OpenZeppelin's Base64
        return string(
            abi.encodePacked(
                "data:application/json;base64,",
                Base64.encode(json)
            )
        );
    }
    
    // Make NFTs soulbound
    function _beforeTokenTransfer(
        address from,
        address,
        uint256,
        uint256
    ) internal pure {
        require(from == address(0), "Soulbound: cannot transfer");
    }
    
    function approve(address, uint256) public pure override {
        revert("Soulbound: cannot approve");
    }
    
    function setApprovalForAll(address, bool) public pure override {
        revert("Soulbound: cannot approve");
    }
}
