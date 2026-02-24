const cors = require('cors');


const corsOptions = {
  origin: [
    'http://localhost:8000', // API url
    'http://localhost:5173', // Frontend Url
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, 
  optionsSuccessStatus: 204
};

module.exports = cors(corsOptions);