// server create hum 2 tarike se kar sakte using Express js and using in built http module.

//creating server using http module
const http = require("http");
http.createServer((req, res)=>{
 res.write("<h1> Jay Shree Krishna </h1>")
 res.end("Hello Ji"); //end karna jaruri hota hai
}).listen(4800) // port define krna jaruri hai