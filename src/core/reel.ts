import {RNG} from '../utils/random-number.ts'
import type {StopIndex, SymbolId} from "./types.ts";

export class Reel {

    private symbols: SymbolId[]

    constructor(symbols: SymbolId[]) {
        this.symbols = symbols
    }

    spin(rndGen: RNG) {
        //correct position of the barrel
        return rndGen.nextInt(this.symbols.length)
    }

    getSymbolAt(index: StopIndex) {
        const len = this.symbols.length;
        //positive number
        const pos = ((index % len) + len) % len;
        return this.symbols[pos];
    }

    getWindow(stop: StopIndex): SymbolId[] {
        const result: SymbolId[] = [];
        result.push(this.getSymbolAt(stop - 1))
        result.push(this.getSymbolAt(stop))
        result.push(this.getSymbolAt(stop + 1))
        return result;
    }
}