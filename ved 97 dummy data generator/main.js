import mongoose from "mongoose";
import express from "express";
import { Employee } from "./models/Employee.js";


mongoose.connect('mongodb://localhost:27017/company');
const port = 3000


const app = express()
app.set('view engine', 'ejs');

const getRandom= (arr)=>{
    let rno=Math.floor(Math.random() *(arr.length-1))
    return arr[rno]
}


app.get('/', (req, res) => {
  let generate = "generate data";
  res.render('index', { generate: generate });
});

app.get('/generate', async (req, res) => {
  //generate random data
  let randomNames=["Rohan","Sohan","Mohan","Sobhan"]
  let randomLang=["python","js","C++","Java"]
  let randomCities=["Delhi","kolkata","punjab","mumbai"]
  for (let index = 0; index < 10; index++) {
    let e = await Employee.create({
      name: getRandom(randomNames),
      salary: Math.floor(Math.random()* 22000),
      language: getRandom(randomLang),
      city:getRandom(randomCities),
      isManager: (Math.random()>0)?true:false

    })

  }
  res.render('index', { generate: generate });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})