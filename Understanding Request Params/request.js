const http = require("http");

http.createServer((req,res)=>{
    // console.log(req)
    // console.log(req.header)
    // console.log(req.url)
    // res.end("Jay Shree Krishna")

    if(req.url=="/"){
         res.write("Jay Shree Krishna")
    }
    else if(req.url=="/login"){
         res.write("Login Page")
    }
    else{
         res.write("Other Page")
    }
   
    res.end();
}).listen(5600);