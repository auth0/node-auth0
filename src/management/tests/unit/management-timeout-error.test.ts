import * as fs from "fs";
import * as path from "path";
import { ManagementError, ManagementTimeoutError } from "../../errors/index.js";

describe("ManagementTimeoutError", () => {
    it("extends ManagementError and preserves message, name, and cause", () => {
        const rootCause = new Error("socket hang up");
        const err = new ManagementTimeoutError("Timeout exceeded when calling GET /users.", {
            cause: rootCause,
        });

        expect(err).toBeInstanceOf(Error);
        expect(err).toBeInstanceOf(ManagementError);
        expect(err).toBeInstanceOf(ManagementTimeoutError);
        expect(err.name).toBe("ManagementTimeoutError");
        expect(err.message).toContain("Timeout exceeded when calling GET /users.");
        expect(err.cause).toBe(rootCause);
    });

    it("imports ManagementError directly rather than cycling through the errors barrel", () => {
        const sourcePath = path.resolve(__dirname, "../../errors/ManagementTimeoutError.ts");
        const source = fs.readFileSync(sourcePath, "utf8");

        expect(source).toContain('import { ManagementError } from "./ManagementError.js";');
        expect(source).not.toContain("./index.js");
    });
});
