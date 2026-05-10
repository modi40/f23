
const http = require("http");
const myModule = require("./modules");

http.createServer((req, res) => {

    res.writeHead(200, { "Content-Type": "text/html" });

    res.write("Today's Date and Time: " + myModule.dateTime());

    res.end();

}).listen(3000);

console.log("Server running at http://localhost:3000");