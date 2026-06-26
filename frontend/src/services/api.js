import axios from 'axios';

// Placeholder base URL for the backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const analyzeRepository = async (repoUrl) => {
  // Simulate API delay for demo
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          success: true,
          message: 'Repository indexed successfully',
          summary: {
            totalFiles: 245,
            languages: ['TypeScript', 'Solidity', 'Python'],
            frameworks: ['React', 'Hardhat'],
            techStack: ['Node.js', 'Ethers.js', 'Vite'],
            architecture: 'Monorepo',
            configFiles: ['package.json', 'hardhat.config.js'],
          }
        }
      });
    }, 4000); // 4 seconds loading demo
  });
  // Real implementation:
  // return apiClient.post('/analyze', { url: repoUrl });
};

export const chatWithRepository = async (message, context) => {
  // Simulate API delay for demo
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          reply: `Here is some information about your query regarding **${message}**.\n\nThe project uses a standard React architecture for the frontend and Hardhat for smart contracts.\n\n### Key Components\n- \`OrderEscrow.sol\`: Manages payments.\n- \`Frontend\`: Built with Vite and React.\n\n\`\`\`javascript\nconst example = "This is a code block";\nconsole.log(example);\n\`\`\``,
          relevantFiles: ['OrderEscrow.sol', 'README.md', 'package.json']
        }
      });
    }, 1500);
  });
  // Real implementation:
  // return apiClient.post('/chat', { message, context });
};
