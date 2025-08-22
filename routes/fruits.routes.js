const express = require('express')
const router = express.Router();
const fruitController = require('../controllers/fruits.controller')

router.get('/',fruitController.getAllFruits)

module.exports = router