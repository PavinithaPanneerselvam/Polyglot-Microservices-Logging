
import logging
import uuid

from fastapi import FastAPI, Request
from pythonjsonlogger.json import JsonFormatter

app = FastAPI(title="Payment Service")

# Configure structured JSON logging
logger = logging.getLogger("payment-service")
logger.setLevel(logging.INFO)
logger.handlers.clear()
logger.propagate = False

handler = logging.StreamHandler()

formatter = JsonFormatter(
    "%(asctime)s %(levelname)s %(name)s %(message)s "
    "%(correlation_id)s %(service)s %(environment)s"
)

handler.setFormatter(formatter)
logger.addHandler(handler)


# Correlation ID middleware
@app.middleware("http")
async def correlation_id_middleware(request: Request, call_next):

    incoming_id = request.headers.get("X-Correlation-ID")

    try:
        correlation_id = (
            str(uuid.UUID(incoming_id))
            if incoming_id
            else str(uuid.uuid4())
        )
    except ValueError:
        correlation_id = str(uuid.uuid4())

    request.state.correlation_id = correlation_id

    response = await call_next(request)

    response.headers["X-Correlation-ID"] = correlation_id

    return response


# Common logging fields
def get_log_fields(request: Request):
    return {
        "correlation_id": request.state.correlation_id,
        "service": "payment-service",
        "environment": "development"
    }


@app.get("/")
def home(request: Request):
    logger.info(
        "Payment service home endpoint accessed",
        extra=get_log_fields(request)
    )

    return {
        "service": "Payment Service",
        "status": "Running",
        "language": "Python"
    }


@app.get("/payments")
def payments(request: Request):
    logger.info(
        "Fetching payment records",
        extra=get_log_fields(request)
    )

    return {
        "message": "Payments retrieved successfully",
        "payments": [
            {"id": 501, "amount": 1500},
            {"id": 502, "amount": 2500}
        ]
    }


@app.get("/error")
def error(request: Request):
    logger.error(
        "Sample payment processing error",
        extra=get_log_fields(request)
    )

    return {
        "error": "Sample payment error"
    }
