import {useState} from 'react';
import {Reel} from "../core/reel.ts";
import {SlotMachine} from "../core/slot-machine.ts";
import {RNG} from "../utils/random-number.ts";


const reels = [
    new Reel(['A', 'B', 'C', 'D', 'E']),
    new Reel(['A', 'B', 'C', 'D', 'E']),
    new Reel(['A', 'B', 'C', 'D', 'E']),
];

const payline = [1, 1, 1];
const machine = new SlotMachine(reels, payline);
const rng = new RNG(42);

export function SlotMachineView() {
    const [grid, setGrid] = useState<string[][]>([]);
    const [line, setLine] = useState<string[]>([]);
    const [isWin, setIsWin] = useState<boolean>(false);

    const handleSpin = () => {
        const result = machine.spin(rng);
        setGrid(result.grid);
        setLine(result.lineResult);
        setIsWin(result.isWin);
    };


    return (
        <div style={{padding: 20}}>
            <h2>🎰 Demo Slot Machine</h2>
            <button onClick={handleSpin}>Spin</button>

            <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
                {grid.map((col, i) => (
                    <div key={i} style={{margin: '0 10px'}}>
                        {col.map((symbol, j) => (
                            <div
                                key={j}
                                style={{
                                    width: 40,
                                    height: 40,
                                    border: '1px solid black',
                                    color: line[i] === symbol && j === 1 && isWin ? 'white': 'black',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: 4,
                                    background: line[i] === symbol && j === 1 ? (
                                        isWin ? '#a146d6' : '#ffd700'
                                    ) : '#08ff00',
                                }}
                            >
                                {symbol}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {isWin !== null && (
                <p style={{ marginTop: 10, fontWeight: 'bold' }}>
                    {isWin ? '🎉 WIN!' : '💀 LOSE'}
                </p>
            )}
        </div>
    );
}
