export function withTimestamp<This, Args extends [string, ...any[]], Return>(
    target: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
) {
    if (context.kind !== "method") {
        throw new Error("withTimestamp can only be applied to methods.");
    }
    return function (this: This, ...args: Args): Return {
        const message = args[0];
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const seconds = String(now.getSeconds()).padStart(2, "0");
        const timestamp = `[${year}-${month}-${day} ${hours}:${minutes}:${seconds}]`;

        args[0] = `${timestamp} ${message}` as any;
        return target.apply(this, args);
    };
}

export function uppercase<This, Args extends [string, ...any[]], Return>(
    target: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
) {
    if (context.kind !== "method") {
        throw new Error("uppercase can only be applied to methods.");
    }
    return function (this: This, ...args: Args): Return {
        const message = args[0];
        if (typeof message === "string") {
            args[0] = message.toUpperCase() as any;
        }
        return target.apply(this, args);
    };
}
