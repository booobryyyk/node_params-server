/* eslint-disable no-console */
'use strict';

const http = require('http');

function createServer() {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });

    const url = new URL(req.url, `http://${req.headers.host}`);

    const path = url.pathname;
    const queryParams = url.searchParams;

    const parts = path.split('/').filter(Boolean);
    const query = Object.fromEntries(queryParams);

    res.end(JSON.stringify({ parts, query }));
  });

  return server;
}

module.exports = {
  createServer,
};
