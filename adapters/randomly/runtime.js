import { random } from "./randomness-kit/index.ts";
const rng = random();

export async function onExec(nodeType, input, config) {
    switch (nodeType) {
        case "zerofoil.randomly.int": {
            const min = Math.min(input.from, input.to);
            const max = Math.max(input.from, input.to);
            const result = rng.int(min, max);
            return { result };
        }
        case "zerofoil.randomly.string": {
            const result = rng.string(input.length, input.charset === "" ? undefined : input.charset);
            return { result };
        }
        case "zerofoil.randomly.bool": {
            const result = rng.bool();
            return { result };
        }
        case "zerofoil.randomly.arrayPick": {
            const result = rng.pick(input.array);
            return { result };
        }
        case "zerofoil.randomly.arrayShuffle": {
            const array = [...input.array];
            for (let i = array.length - 1; i > 0; i--) {
                const j = rng.int(0, i);
                const tmp = array[i];
                array[i] = array[j];
                array[j] = tmp;
            }
            return { result: array };
        }
        case "zerofoil.randomly.hex": {
            const result = rng.string(input.length, "0123456789abcdef");
            return { result };
        }
        case "zerofoil.randomly.base64": {
            const result = rng.string(input.length, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+");
            return { result };
        }
        case "zerofoil.randomly.uuid": {
            const result = crypto.randomUUID();
            return { result };
        }
    }
}