import http from "http";



const port=5000;


http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/plain"});
    res.write("hello to backend");
    res.end();

}).listen(port,()=>{
    console.log("server is running on port 5000");
    
})