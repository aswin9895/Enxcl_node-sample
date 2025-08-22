const express = require('express')
const app = express()
const cors = require('cors');
const fruitRoutes = require('./routes/fruits.routes')
const formRoutes = require('./routes/form.route')

require('dotenv').config()

app.use(cors());
app.use(express.json())
app.use('/api/fruits',fruitRoutes)
app.use('/api/forms',formRoutes)
app.use('/api/delete',formRoutes)
// app.use('/api/getForms',formRoutes)


module.exports=app