const http = require("http");

const data = [
    {
        name:"Yashvi",
        gender :"female"
    },

     {
        name:"Deepak",
        gender :"male"
    },

     {
        name:"Sarita",
        gender :"female"
    },

     {
        name:"Krishna",
        gender :"male"
    }
]
http.createServer((req, res)=>{
    res.setHeader("Content-Type","application/json");
    res.write(JSON.stringify(data));
    res.end();
}).listen(5200);