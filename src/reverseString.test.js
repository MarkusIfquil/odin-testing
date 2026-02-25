import { reverseString } from "./reverseString.js";
test("empty string returns", () => {
    expect(reverseString("")).toBe("");
});
test("one letter string returns same", () => {
    expect(reverseString("a")).toBe("a");
});
test("lowercase string returns reverse", () => {
    expect(reverseString("abcd")).toBe("dcba");
});
test("mixed case string returns reverse", () => {
    expect(reverseString("aBcD")).toBe("DcBa");
});
