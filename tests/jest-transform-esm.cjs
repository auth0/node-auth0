// Jest transformer for ESM-only dependencies (jose 6) when Jest runs in its default CommonJS mode.
//
// ts-jest is not used for this: it reuses the first transformer config it created for a project, so a per-pattern
// `target` is ignored and the dependency is compiled with the project's ES6 target. That down-levels jose's error
// classes in a way that makes them throw "Must call super constructor in derived class", so errors thrown by jose would
// surface as ReferenceErrors. Compiling at ES2022 keeps the classes intact.
const ts = require("typescript");

module.exports = {
    process(source, filename) {
        const { outputText } = ts.transpileModule(source, {
            fileName: filename,
            compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
        });
        return { code: outputText };
    },
};
