// jose 6 is ESM-only, so Jest (which loads CommonJS by default) has to transform it. ts-jest compiles it at
// ES2022 because down-levelling jose's error classes to ES6 breaks them.
const joseTransform = {
    "^.+/node_modules/jose/.+\\.js$": [
        "ts-jest",
        { tsconfig: { allowJs: true, target: "ES2022", module: "commonjs", skipLibCheck: true } },
    ],
};
const joseTransformIgnorePatterns = ["/node_modules/(?!jose/)"];

/** @type {import('jest').Config} */
export default {
    preset: "ts-jest",
    testEnvironment: "node",
    collectCoverage: false, // Disabled by default, enabled via --coverage flag
    collectCoverageFrom: [
        "src/**/*.{ts,js}",
        "!src/**/*.d.ts",
        "!src/**/*.test.ts",
        "!src/**/*.spec.ts",
        "!src/**/tests/**",
        "!src/**/__tests__/**",
        "!src/**/__mocks__/**",
    ],
    coverageDirectory: "coverage",
    coverageReporters: ["text", "lcov", "html", "json"],
    coverageThreshold: {
        global: {
            branches: 70,
            functions: 90,
            lines: 75,
            statements: 75,
        },
    },
    projects: [
        {
            displayName: "unit",
            preset: "ts-jest",
            testEnvironment: "node",
            roots: ["<rootDir>/src/management/tests"],
            testPathIgnorePatterns: ["/tests/wire/"],
            moduleNameMapper: {
                "^(\.{1,2}/.*)\.js$": "$1",
            },
            setupFilesAfterEnv: ["<rootDir>/src/management/tests/setup.ts"],
            transform: {
                "^.+\\.tsx?$": [
                    "ts-jest",
                    {
                        tsconfig: "<rootDir>/src/management/tests/tsconfig.json",
                    },
                ],
                ...joseTransform,
            },
            transformIgnorePatterns: joseTransformIgnorePatterns,
        },
        {
            displayName: "wire",
            preset: "ts-jest",
            testEnvironment: "node",
            moduleNameMapper: {
                "^(\.{1,2}/.*)\.js$": "$1",
            },
            roots: ["<rootDir>/src/management/tests/wire"],
            setupFilesAfterEnv: [
                "<rootDir>/src/management/tests/setup.ts",
                "<rootDir>/src/management/tests/mock-server/setup.ts",
            ],
            transform: {
                "^.+\\.tsx?$": [
                    "ts-jest",
                    {
                        tsconfig: "<rootDir>/src/management/tests/tsconfig.json",
                    },
                ],
                ...joseTransform,
            },
            transformIgnorePatterns: joseTransformIgnorePatterns,
        },
        {
            displayName: "root-tests",
            preset: "ts-jest/presets/default-esm",
            testEnvironment: "node",
            moduleNameMapper: {
                "^(\\.{1,2}/.*)\\.js$": "$1",
            },
            extensionsToTreatAsEsm: [".ts"],
            transform: {
                "^.+\\.tsx?$": [
                    "ts-jest",
                    {
                        useESM: true,
                    },
                ],
                ...joseTransform,
            },
            transformIgnorePatterns: [
                "node_modules/(?!(node-fetch|jose/dist|@auth0|@noble|p-queue|p-timeout|eventemitter3|uuid)/)",
            ],
            roots: ["<rootDir>/tests"],
            setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
        },
    ],
    workerThreads: false,
    passWithNoTests: true,
};
