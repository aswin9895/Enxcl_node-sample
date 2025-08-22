const fruitServices = require('../services/fruits.service')

exports.getAllFruits=(req,res)=>{
    const fruits = fruitServices.getFruits()
    res.send(fruits)
}