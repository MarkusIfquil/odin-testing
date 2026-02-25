import analyze from "./analyze.js";

test("returns correct object", () => {
    const obj = analyze([]);
    expect(obj).toHaveProperty("average");
    expect(obj).toHaveProperty("min");
    expect(obj).toHaveProperty("max");
    expect(obj).toHaveProperty("length");
});

test("correct average", () => {
    const obj = analyze([1, 2, 2, 3]);
    expect(obj.average).toBe(2);
});

test("correct min", () => {
    const obj = analyze([1, 2, 2, 3]);
    expect(obj.min).toBe(1);
});

test("correct max", () => {
    const obj = analyze([1, 2, 2, 3]);
    expect(obj.max).toBe(3);
});

test("correct length", () => {
    const obj = analyze([1, 2, 2, 3]);
    expect(obj.length).toBe(4);
});

test("empty list returns correctly", () => {
    const obj = analyze([]);
    expect(obj.average).toBe(0);
    expect(obj.min).toBe(0);
    expect(obj.max).toBe(0);
    expect(obj.length).toBe(0);
});
