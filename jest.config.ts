import type { Config } from 'jest';

const config: Config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
  testEnvironment: "node",
  
  // Pour TypeScript
  preset: 'ts-jest',
  
  // Racine des tests
  roots: ['<rootDir>/src'],
  
  // Pattern pour trouver les fichiers de test
  testMatch: ['**/*.test.ts', '**/*.spec.ts'],
  
  // Fichiers à exclure de la couverture de code
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.dto.ts',
    '!src/**/*.entity.ts',
    '!src/config/**',
    '!src/server.ts',
    '!src/app.ts',
  ],
};

export default config;