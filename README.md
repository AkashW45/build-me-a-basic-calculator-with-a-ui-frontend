# Basic Calculator Web UI

A minimal client-side calculator built with HTML, CSS, and JavaScript. Served by a small Express server conforming to the platform deployment contract.

## Quick Start

### Run locally with Node.js

```bash
npm install
npm start
```

The server will start on [http://0.0.0.0:8000](http://0.0.0.0:8000). Open the URL in a browser.

### Run with Docker

```bash
docker build -t calculator-web-ui .
docker run -p 8000:8000 calculator-web-ui
```

## Health Check

`GET /health` returns `{"status":"ok"}` (HTTP 200).

## Features

- Basic arithmetic operations: addition, subtraction, multiplication, division
- Percentage calculation
- Decimal support
- Keyboard input supported
- Division by zero displays "Error"

## Platform Contract Compliance

- Listens on TCP 8000 bound to `0.0.0.0`
- `/health` endpoint available without authentication or dependencies
- Static files served from the same container on the same port
- All API paths used in frontend are relative (none in this case)
