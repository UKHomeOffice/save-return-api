'use strict';

const config = require('../config');
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const tableName = config.tableName;

// Custom JSON formatter function
morgan.format('json', (tokens, req, res) => {
  return JSON.stringify({
    short: `${tokens.method(req, res)} ${tokens.url(req, res)} ${tokens.status(req, res)}`,
    length: tokens.res(req, res, 'content-length'),
    'response-time': tokens['response-time'](req, res) + ' ms',
    timestamp: tokens.date(req, res, 'iso')
  });
});

const app = express();
const { getReports, getId, create, del } = require(`./controllers/${tableName}`);

app.use(bodyParser.json({ limit: config.maxPayloadSize }));

app.use(morgan('json'));

app.get(`/${tableName}/:email`, getReports);
app.get(`/${tableName}/:email/:id`, getId);
app.post(`/${tableName}`, create);
app.delete(`/${tableName}/:email/:id`, del);

app.listen(config.port);
