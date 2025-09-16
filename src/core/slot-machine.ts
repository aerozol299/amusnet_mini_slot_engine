import {Reel} from './reel.ts';
import type {Grid, WinLine, SymbolId} from "./types.ts";
import type {RNG} from "../utils/random-number.ts";

export class SlotMachine {
    private reels: Reel[];
    private winLines: WinLine;

    constructor(reels: Reel[], winLine: WinLine) {
        this.reels = reels;
        this.winLines = winLine;
    }

    spin(rng: RNG): { grid: Grid; lineResult: SymbolId[], isWin: boolean } {


        const stops = this.reels.map((reel) => reel.spin(rng));

        const grid: Grid = this.reels.map((reel, i) =>
            reel.getWindow(stops[i]), // всеки барабан връща 3 символа (горе, център, долу)
        );


        const lineResult = this.reels.map((reel, i) => {
                const window = reel.getWindow(stops[i]);
                return window[this.winLines[i]];
            }
        );

        const isWin = lineResult.every((s) => s === lineResult[0]);


        return {grid, lineResult, isWin};
    }
}
