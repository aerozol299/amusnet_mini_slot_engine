
import {SlotMachine} from "./slot-machine.ts";
import {RNG} from "../utils/random-number.ts";
import {Reel} from "./reel.ts";


test('spin returns grid and lineResult with correct sizes', () => {
    const reels = [
        new Reel(['A','B','C','D','E']),
        new Reel(['A','B','C','D','E']),
        new Reel(['A','B','C','D','E']),
    ];

    const payline = [1,1,1];
    const machine = new SlotMachine(reels, payline);

    const rng = new RNG(42);

    const result = machine.spin(rng);

    console.log(result)

    // grid трябва да е 3 барабана по 3 символа
    expect(result.grid.length).toBe(3);
    expect(result.grid[0].length).toBe(3);

    // lineResult трябва да има по един символ от всеки барабан
    expect(result.lineResult.length).toBe(3);
});
