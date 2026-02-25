export function capitalize(s) {
    if (typeof s !== "string") {
        throw new TypeError("argument is not a string");
    }
    let firstChar = s.charAt(0);
    return firstChar.toUpperCase().concat(s.slice(1));
}
