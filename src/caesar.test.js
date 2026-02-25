import caesar from "./caesar.js";

test("empty string returns empty string", () => {
    expect(caesar("", 5)).toBe("");
});

test("string with zero shift returns string", () => {
    expect(caesar("abcd", 0)).toBe("abcd");
});

test("string with shift returns shifted", () => {
    expect(caesar("abcd", 1)).toBe("bcde");
});

test("string with wrapping shift", () => {
    expect(caesar("xyz", 3)).toBe("abc");
});

test("uppercase string with wrapping shift", () => {
    expect(caesar("XYZ", 3)).toBe("ABC");
});

test("mixed case string with wrapping shift", () => {
    expect(caesar("XyZ", 3)).toBe("AbC");
});

test("punctuation not effected", () => {
    expect(caesar("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
