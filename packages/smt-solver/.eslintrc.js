module.exports = {
  overrides: [
    {
      files: ['**/*.test.ts', '**/*.spec.ts'],
      parserOptions: {
        project: ['./tsconfig.test.json'],
      },
    },
  ],
};
