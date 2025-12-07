const http = require("http");

const data = 48;
const server = http.createServer((req, res)=>{
    res.setHeader("Content-Type","text/html")
    // res.write("<h2>Jay Shree Krishna</h2>")
    // res.end("Jay Shree Krishna")
    res.write(`
        <html>
        <head> <title>Node JS Learning </title></head>
        <body>
        <h1> Jay Shree Krishna </h1>
        <h2>`+data+` </h2>
        </body>
        </html>
        `)
    res.end() // current request ko exit end method se krte
    // process.exit() //process ko end kr diya
})

server.listen(4800);