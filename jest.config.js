//ts-jest to process TS files
//Use node environment
//Look for test tiles under a tests folder with names ending in .test.ts or .test.js

module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    moduleFileExtensions: ['ts', 'js'],
    testMatch: ['**/tests/**/*.test.(ts|js)'],
    globals: {
        'ts-jest': {
        tsconfig: 'tsconfig.json',
        },
    },
};