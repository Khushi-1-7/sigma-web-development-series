
use('SigmaDatabase');

// Insert a few documents into the courses collection.
db.getCollection('courses').insertMany([
  {
    "name": "anaconda",
    "price": 30000,
    "instructor": "Marry"
  },
  {
    "name": "Python",
    "price": 18000,
    "instructor": "CodeWithMosh"
  },
  {
    "name": "JavaScript",
    "price": 15000,
    "instructor": "Brad"
  },
  {
    "name": "C++",
    "price": 17000,
    "instructor": "Bjarne"
  },
  {
    "name": "Data Structures",
    "price": 22000,
    "instructor": "Abdul Bari"
  },
  {
    "name": "Machine Learning",
    "price": 30000,
    "instructor": "Andrew Ng"
  },
  {
    "name": "Web Development",
    "price": 25000,
    "instructor": "Angela Yu"
  },
  {
    "name": "React",
    "price": 20000,
    "instructor": "Maximilian"
  },
  {
    "name": "Node.js",
    "price": 21000,
    "instructor": "Traversy"
  },
  {
    "name": "MongoDB",
    "price": 19000,
    "instructor": "Harry"
  }
]);


// Print a message to the output window.
console.log(`data inserted successfully`);


