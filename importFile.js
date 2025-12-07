// import { firstName } from "./exportFile";  --> hum ye nhi kar sakte becoz node ye nhi samjh pata
// jS mein ye chiz sahi chalegi lekin node mein nhi kyunki node abhi iss chiz ko samjh hi nahi paya hai, haa kuch libraries daal k karva sakte lekin by default aese nhi karva sakte.

const data = require("./exportFile")
// const {username} = require("./exportFile")  --> hum isko destructure bhi kar sakte


console.log(data) // ye ek object aaya
console.log("==firstName==",data.firstName)