
//CRUD Operations
use("CrudDb")

//create
db.createCollection("courses")

db.courses.insertOne({
    name: "harry's web dev free course",
    price: 0,
    assignments: 12,
    projects: 45
})

db.courses.insertMany([
    {
        "name": "harry's AI ML free course",
        "price": 0,
        "assignments": 15,
        "projects": 20
    },
    {
        "name": "python basics course",
        "price": 500,
        "assignments": 10,
        "projects": 20
    },
    {
        "name": "javascript complete guide",
        "price": 800,
        "assignments": 15,
        "projects": 30
    },
    {
        "name": "react js bootcamp",
        "price": 1200,
        "assignments": 18,
        "projects": 35
    },
    {
        "name": "node js backend course",
        "price": 1000,
        "assignments": 14,
        "projects": 28
    },
    {
        "name": "full stack web dev",
        "price": 2000,
        "assignments": 25,
        "projects": 50
    },
    {
        "name": "mongodb database course",
        "price": 700,
        "assignments": 9,
        "projects": 15
    },
    {
        "name": "data structures in javascript",
        "price": 900,
        "assignments": 20,
        "projects": 22
    },
    {
        "name": "ai basics for beginners",
        "price": 1500,
        "assignments": 16,
        "projects": 18
    },
    {
        "name": "advanced backend development",
        "price": 2500,
        "assignments": 30,
        "projects": 40
    }
])

//READ
//let a = db.courses.find({ price: 0 })
//console.log(a);

//let b = db.courses.findOne({ price: 0 })
//console.log(b)

//UPDATE

//db.courses.updateOne({price:0},{$set:{price:100}})

//db.courses.updateMany({price:0},{$set:{price:100}})

//DELETE
//db.courses.deleteOne({price:100})

//db.courses.deleteMany({price:100})