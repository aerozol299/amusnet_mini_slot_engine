import { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';
import {Reel} from "../core/reel.ts";
import {SlotMachine} from "../core/slot-machine.ts";
import {RNG} from "../utils/random-number.ts";
import {ReelView} from "./reel-view.ts";

const reels = [
    new Reel(['A','B','C','D','E']),
    new Reel(['A','B','C','D','E']),
    new Reel(['A','B','C','D','E']),
];

const winLine = [1,1,1];
const machine = new SlotMachine(reels, winLine);
const rng = new RNG(42);

export function PixiSlotMachine() {
    const containerRef = useRef<HTMLDivElement>(null);
    const appRef = useRef<PIXI.Application>(null);
    const reelViewsRef = useRef<ReelView[]>([]);

    useEffect(() => {
        const app = new PIXI.Application();
        app.init({ width: 400, height: 400, background: '#ffffff' }).then(() => {
            appRef.current = app;

            if (containerRef.current) {
                containerRef.current.appendChild(app.canvas as unknown as Node );
            }

            for (let i = 0; i < 3; i++) {
                const rv = new ReelView();
                rv.x = i * 100 + 50;
                rv.y = 50;
                app.stage.addChild(rv);
                reelViewsRef.current.push(rv);
            }

            // ticker loop
            app.ticker.add(() => {
                reelViewsRef.current.forEach((rv) => rv.update( ));
            });
        });

        return () => {
            appRef.current?.destroy(true, { children: true });
        };
    }, []);

    const handleSpin = () => {
        reelViewsRef.current.forEach((rv) => rv.resetHighlight());

        reelViewsRef.current.forEach((rv) => rv.startSpin());

        const result = machine.spin(rng);

        reelViewsRef.current.forEach((rv, i) => {
            setTimeout(() => {
                rv.stopSpin(result.grid[i]);

                //the latest reel must check the line for win
                if (i === reelViewsRef.current.length - 1) {
                    const lineSymbols = result.lineResult;
                    const allSame = lineSymbols.every((s) => s === lineSymbols[0]);

                    if (allSame) {
                        reelViewsRef.current.forEach((rv) => rv.highlightRow(1));
                    }
                }
            }, 200 + i * 500);

        });
    };

    return (
        <div>
            <div ref={containerRef}></div>
            <button onClick={handleSpin}>Spin</button>
        </div>
    );
}
