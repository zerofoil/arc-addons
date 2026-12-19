export async function onExec(nodeType, input, config) {
    if (nodeType == "zerofoil.randomly.random") {
        const min = Math.min(from, to);
        const max = Math.max(from, to);
        const result = Math.floor(Math.random() * (max - min + 1)) + min;

        return { result: result };
    }
}