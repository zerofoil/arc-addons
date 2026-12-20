export async function onExec(nodeType, input, config) {
    if (nodeType == "zerofoil.randomly.random") {
        const min = Math.min(input.from, input.to);
        const max = Math.max(input.from, input.to);
        const result = Math.floor(Math.random() * (max - min + 1)) + min;

        return { result: result };
    }
}