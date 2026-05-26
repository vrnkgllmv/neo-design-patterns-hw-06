import { IMessageService } from "./IMessageService";

export class RateLimitProxy implements IMessageService {
    private lastSentTime: number = 0;

    constructor(
        private wrappee: IMessageService,
        private intervalMs: number
    ) {}

    send(message: string): void {
        const currentTime = Date.now();
        const elapsed = currentTime - this.lastSentTime;

        if (this.lastSentTime !== 0 && elapsed < this.intervalMs) {
            console.log("[RateLimit] skipped");
            return;
        }

        this.lastSentTime = currentTime;
        this.wrappee.send(message);
    }
}

export function createRateLimitProxy(
    wrappee: IMessageService,
    intervalMs: number
): IMessageService {
    return new RateLimitProxy(wrappee, intervalMs);
}
