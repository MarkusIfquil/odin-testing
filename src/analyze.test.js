import analyze from "./analyze.js";

test("returns correct object", () => {
    const obj = analyze([]);
    expect(obj).toHaveProperty("average");
    expect(obj).toHaveProperty("min");
    expect(obj).toHaveProperty("max");
    expect(obj).toHaveProperty("length");
});
