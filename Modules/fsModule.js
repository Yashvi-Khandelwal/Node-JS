const fs = require("fs")
const path = require("path")
const fileName = "demo.txt"
const filePath = path.join(__dirname,fileName)
// Write data
// const writeFile = fs.writeFileSync(fileName, "This is created y=using fs module")

//Read data
// const readFile = fs.readFileSync(fileName,'utf-8')
// console.log("==without UTF==",readFile) //we are getting buffer
// console.log("==stringify method==",readFile.toString())
// console.log("==after adding utf-8==",readFile)

//Updata data
const updateFile = fs.appendFileSync(filePath," I am updating content using append of fs",'utf8')