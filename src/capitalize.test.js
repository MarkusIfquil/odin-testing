import {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray,
} from "./capitalize.js";

test("returns a string", () => {
    expect(typeof capitalize("")).toBe("string");
});

test("empty string returns empty string", () => {
    expect(capitalize("")).toBe("");
});

test("uppercase string stays uppercase", () => {
    expect(capitalize("WORD")).toBe("WORD");
});

test("word with uppercase first letter stays unchanged", () => {
    expect(capitalize("Word")).toBe("Word");
});

test("lowercase string gets uppercase first letter", () => {
    expect(capitalize("word")).toBe("Word");
});

test("uppercase string with lowercase first letter is fully uppercase", () => {
    expect(capitalize("wORD")).toBe("WORD");
});

test("non string types throw error", () => {
    expect(() => capitalize(1)).toThrow(TypeError);
});
