const express = require('express')
const router = express.Router();

const formContrller= require('../controllers/form.controller')


router.post('/',formContrller.postData)
router.get('/',formContrller.getData)
router.delete('/deleteItem/:name',formContrller.deleteData)


module.exports = router