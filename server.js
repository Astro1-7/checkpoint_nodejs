var http = require('http');

var server = http.createServer(function (req, res) {
    res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<h1 style="color:blue;">Hello World</h1>');
})

server.listen(3000,"localhost",() => {
    console.log("Server is running on http://localhost:3000");
});