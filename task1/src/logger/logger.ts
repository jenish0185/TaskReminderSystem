import winston from "winston";

const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
        }),
    ),
    transports: [
        // Print to console
        new winston.transports.Console(),
        // Write all logs to logs/combined.log
        new winston.transports.File({ filename: "logs/combined.log" }),
        // Write only errors to logs/error.log
        new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    ],
});

export default logger;
