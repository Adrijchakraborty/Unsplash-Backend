class AppError extends Error {
    public statusCode: number;
    public code?: number;
    public status: string;
    public isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;

        // Preserve proper stack trace in Node
        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;
