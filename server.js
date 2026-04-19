const express = require('express')
const colors = require('colors')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const connectDb = require('./config/db')
 dotenv.config()

//connection
connectDb()

const app =express()

//middleware
app.use(express.json())


app.use('/api/v1/test', equire('./routes/testRoute'))
app.use('/api/v1/auth', equire('./routes/authRoutes'))
app.use('/api/v1/user', equire('./routes/userRoutes'))
app.use('/api/v1/auth',require('./routes/authRouts'))
app.get('/',(req,res)=>{
    res.status(200).send("welcome to node project")
})


const port = process.env.PORT || 3000




