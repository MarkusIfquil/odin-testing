export default function caesar(s, shiftAmount) {
    return s
        .split("")
        .map((c) => {
            const isAlphabetic = /[A-Za-z]/.test(c);
            if (!isAlphabetic) {
                return c;
            }
            const charCode = c.charCodeAt(0);
            const shifted = charCode + shiftAmount;
            let baseChar = "";
            let endChar = "";
            if (c == c.toUpperCase()) {
                baseChar = "A".charCodeAt(0);
                endChar = "Z".charCodeAt(0);
            } else {
                baseChar = "a".charCodeAt(0);
                endChar = "z".charCodeAt(0);
            }
            let finalChar =
                ((shifted - baseChar) % (endChar + 1 - baseChar)) + baseChar;

            return String.fromCharCode(finalChar);
        })
        .join("");
}
