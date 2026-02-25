export default function analyze(list) {
    const length = list.length;
    let average = 0;
    let min = 0;
    let max = 0;
    if (length != 0) {
        average =
            list.reduce((acc, x) => {
                return acc + x;
            }, 0) / length;
        min = list.reduce((acc, x) => {
            return x < acc ? x : acc;
        });
        max = list.reduce((acc, x) => {
            return x > acc ? x : acc;
        });
    }
    return {
        average,
        min,
        max,
        length,
    };
}
