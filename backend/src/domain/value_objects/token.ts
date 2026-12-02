import { randomBytes, createHash, timingSafeEqual } from "node:crypto";

export class Token {
    constructor(
        public readonly value: string,
        public readonly hash: string,
    ) {};

    static generate(bytesLength = 32): Token {
        const raw = randomBytes(bytesLength).toString('hex');
        const hash = createHash('sha256').update(raw).digest('hex');

        return new Token(raw, hash);
    }

    verify(hash: string): boolean {
        const a = Buffer.from(this.hash, "hex")
        const b = Buffer.from(hash, "hex")

        if (a.length !== b.length) return false;
        return timingSafeEqual(a, b);
    }
}