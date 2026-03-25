const express = require('express')
const app = express()
const port = 3000
const fs=require("fs")

app.use(express.static("public"))

//middleware 1- logger for our application
app.use((req, res, next)=> {
    fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}`)
  console.log(`${Date.now()} is a ${req.method}`)
  next()
}) 

//middleware 2
app.use((req, res, next)=> {
  console.log('m2')
  next()
}) 

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('Hello about !')
})

app.get('/contact', (req, res) => {
  res.send('Hello contact !')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})