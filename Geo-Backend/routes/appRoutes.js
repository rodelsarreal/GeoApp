const express = require('express');
// const cors = require('cors');
const router = express.Router();
const userController = require('../controllers/userController');
const historyController = require('../controllers/historyController');


const authorize = require('../middleware/authorizationMiddleware');
router.use(authorize);

// Auth Routes
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.post('/refresh', userController.refresh);

// Geo Related Routes 
router.get('/geo', historyController.createHistory);
router.get('/history', historyController.getHistory);
router.delete('/history', historyController.deleteHistory);

module.exports = router;