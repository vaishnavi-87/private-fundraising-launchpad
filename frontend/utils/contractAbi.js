export const LAUNCHPAD_CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // Match your current deployed address configuration variables

export const LAUNCHPAD_ABI = [
  "function invest(uint256 projectId) external payable",
  "function getProjectBalance(uint256 projectId) external view returns (uint256)",
  "function withdrawFunds(uint256 projectId) external",
  "event InvestmentReceived(address indexed investor, uint256 indexed projectId, uint256 amount)"
];