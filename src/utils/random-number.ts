export class RNG {
    private seed: number;
    private multiplier: number;
    private increment: number;
    private modulus: number

    constructor(seed = Date.now()) {
        this.seed = seed;
        this.multiplier = 9301;
        this.increment = 49297;
        this.modulus = 233280;
    }

    next(): number {
        this.seed = (this.seed * this.multiplier + this.increment) % this.modulus;
        return this.seed / this.modulus;
    }

    nextInt(max: number): number {
        return Math.floor(this.next() * max);
    }
}
