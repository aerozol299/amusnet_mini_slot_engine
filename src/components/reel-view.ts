import * as PIXI from 'pixi.js';
import { gsap } from 'gsap';

const CELL_SIZE = 80;


export class ReelView extends PIXI.Container {
    private symbols: PIXI.Text[] = [];
    private spinning = false;
    private symbolContainer: PIXI.Container;

    constructor() {
        super();

        for (let i = 0; i < 3; i++) {
            const cell = new PIXI.Graphics()
                .rect(0, 0, CELL_SIZE, CELL_SIZE)
                .stroke({ width: 2, color: 0x000000 })
                .fill(0xffffff);
            cell.x = 0;
            cell.y = i * CELL_SIZE;
            this.addChild(cell);
        }

        this.symbolContainer = new PIXI.Container();
        this.addChild(this.symbolContainer);

        const maskGraphics = new PIXI.Graphics()
            .rect(0, 0, CELL_SIZE, CELL_SIZE * 3)
            .fill(0xffffff);
        this.addChild(maskGraphics);
        this.symbolContainer.mask = maskGraphics;

        for (let i = 0; i < 3; i++) {
            const text = new PIXI.Text({
                text: 'A',
                style: { fontFamily: 'Arial', fontSize: 28, fill: 0x000000 },
            });
            text.anchor.set(0.5);
            text.x = CELL_SIZE / 2;
            text.y = i * CELL_SIZE + CELL_SIZE / 2;
            this.symbolContainer.addChild(text);
            this.symbols.push(text);
        }
    }

    startSpin() {
        this.spinning = true;
    }

    stopSpin(finalSymbols: string[]) {
        this.spinning = false;
        this.symbols.forEach((t, i) => {
            console.log(finalSymbols)
            t.text = finalSymbols[i];
        });
    }

    update() {
        if (!this.spinning) return;

        const chars = ['A','B','C','D','E'];
        this.symbols.forEach((t) => {
            const currentIndex = chars.indexOf(t.text);
            const nextIndex = (currentIndex + 1) % chars.length;
            t.text = chars[nextIndex];
        });
    }

    resetHighlight() {
        this.children.forEach((child) => {
            if (child instanceof PIXI.Graphics) {
                child.tint = 0xffffff;
                child.alpha = 1;

                //remove the already stopped animation from highlight row
                gsap.killTweensOf(child);
            }
        });
    }

    highlightRow(rowIndex: number) {
        this.children.forEach((child) => {
            if (child instanceof PIXI.Graphics && child.y === rowIndex * CELL_SIZE) {
                child.tint = 0xffd700;
                gsap.to(child, {
                    alpha: 0.3,
                    duration: 0.5,
                    yoyo: true,
                    repeat: 3,
                    ease: "power1.inOut"
                });
            }
        });
    }
}