import {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray,
} from "./index.js";

test("returns a string", () => {
    expect(typeof capitalize("")).toBe("string");
});
