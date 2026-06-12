// Mock Express before loading the server module
const mockApp = {
  get: jest.fn(),
  use: jest.fn(),
  listen: jest.fn((_port, _host, callback) => {
    // Invoke the callback so that console.log gets called
    if (callback) callback();
  }),
};

jest.mock('express', () => {
  const express = jest.fn(() => mockApp);
  express.static = jest.fn(() => 'staticMiddleware');
  return express;
});

jest.mock('path', () => ({
  join: jest.fn((...args) => args.join('/')),
}));

const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

// Now require the server module – this will execute the setup code
require('./server');

describe('Express app setup', () => {
  test('should register a health GET endpoint on /health', () => {
    expect(mockApp.get).toHaveBeenCalledWith('/health', expect.any(Function));
  });

  test('should serve static files from the static directory', () => {
    expect(mockApp.use).toHaveBeenCalledWith('staticMiddleware');
    // Additional check: ensure express.static was called with the result of path.join
    const path = require('path');
    expect(require('express').static).toHaveBeenCalledWith(
      path.join(expect.any(String), 'static')
    );
  });

  test('should register a catch-all wildcard route for SPA', () => {
    expect(mockApp.get).toHaveBeenCalledWith('*', expect.any(Function));
  });

  test('should listen on port 8000 and host 0.0.0.0, and log startup', () => {
    expect(mockApp.listen).toHaveBeenCalledWith(8000, '0.0.0.0', expect.any(Function));
    expect(consoleLogSpy).toHaveBeenCalledWith(
      'Calculator UI server running at http://0.0.0.0:8000'
    );
  });
});

describe('/health handler', () => {
  let healthHandler;
  beforeAll(() => {
    const healthCall = mockApp.get.mock.calls.find(call => call[0] === '/health');
    healthHandler = healthCall[1];
  });

  test('should respond with status 200 and JSON { status: ok }', () => {
    const req = {};
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    healthHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ status: 'ok' });
  });
});

describe('* wildcard handler', () => {
  let wildcardHandler;
  beforeAll(() => {
    const wildcardCall = mockApp.get.mock.calls.find(call => call[0] === '*');
    wildcardHandler = wildcardCall[1];
  });

  test('should send index.html from the static directory', () => {
    const req = {};
    const res = {
      sendFile: jest.fn(),
    };
    const path = require('path');
    wildcardHandler(req, res);
    const expectedPath = path.join(expect.any(String), 'static', 'index.html');
    expect(res.sendFile).toHaveBeenCalledWith(expectedPath);
  });
});

afterAll(() => {
  consoleLogSpy.mockRestore();
  jest.restoreAllMocks();
});