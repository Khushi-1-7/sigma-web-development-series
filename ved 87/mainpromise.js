 import fs from "fs/promises"

 let a=await fs.readFile("harry.txt")
 let b=await fs.appendFile("harry.txt","\n\n\n\n i am also a good girl")
 console.log(a.toString(),b)