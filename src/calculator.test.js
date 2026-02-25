import calculator from "./calculator.js";

test("calculator exists and has methods", () => {
    expect(calculator).toHaveProperty("add");
    expect(calculator).toHaveProperty("subtract");
    expect(calculator).toHaveProperty("divide");
    expect(calculator).toHaveProperty("multiply");
});

test("add function adds", () => {
    expect(calculator.add(2, 5)).toBe(7);
});

test("subtract function subtracts", () => {
    expect(calculator.subtract(2, 5)).toBe(-3);
});

test("divide function divides", () => {
    expect(calculator.divide(6, 2)).toBe(3);
});

test("multiply function multiplies", () => {
    expect(calculator.multiply(6, 2)).toBe(12);
});
