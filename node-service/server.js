
const express = require("express");
const pino = require("pino");
const pinoHttp = require("pino-http");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 8082;

// Structured logging with sensitive-data masking
const logger = pino({
    level: "info",
    base: {
        service: "order-service",
        environment: "development"
    },
    redact: {
        paths: [
            "req.headers.authorization",
            "req.headers.cookie",
            "req.headers.x-api-key"
        ],
        censor: "[REDACTED]"
    }
});

app.use(express.json());

// Correlation ID middleware and HTTP request logging
app.use(pinoHttp({
    logger,

    genReqId: (req, res) => {
        const incomingId = req.headers["x-correlation-id"];

        const validId =
            typeof incomingId === "string" &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(incomingId);

        const correlationId = validId ? incomingId : randomUUID();

        res.setHeader("X-Correlation-ID", correlationId);

        return correlationId;
    },

    customProps: (req) => ({
        correlation_id: req.id
    })
}));

app.get("/", (req, res) => {
    req.log.info("Order service home endpoint accessed");

    res.json({
        service: "Order Service",
        status: "Running",
        language: "Node.js"
    });
});

app.get("/orders", (req, res) => {
    req.log.info("Fetching all orders");

    res.json({
        message: "Orders retrieved successfully",
        orders: [
            { id: 101, product: "Laptop" },
            { id: 102, product: "Mobile" }
        ]
    });
});

app.get("/error", (req, res) => {
    req.log.error("Sample order service error");

    res.status(500).json({
        error: "Sample order processing error"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    logger.info(`Order Service running on port ${PORT}`);
});
