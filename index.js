const fs = require("fs");
const http = require("http");
const HttpDispatcher = require("httpdispatcher");

const dispatcher = new HttpDispatcher();
const PORT = 8080;

function handleRequest(request, response) {
    try {
        dispatcher.dispatch(request, response);
    } catch (e) {
        console.log("no route");
    }
}

const server = http.createServer(handleRequest);

dispatcher.onGet("/", function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    const index = fs.readFileSync(__dirname + "/pages/index.html");
    res.end(index);
});

dispatcher.onGet("/about", function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    const about = fs.readFileSync(__dirname + "/pages/about.html");
    res.end(about);
});

dispatcher.onGet("/contact-me", function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    const contact = fs.readFileSync(__dirname + "/pages/contact-me.html");
    res.end(contact);
});

dispatcher.onError(function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    const error = fs.readFileSync(__dirname + "/pages/404.html");
    res.end(error);
});

server.listen(PORT, function () {
    console.log(`Server running at localhost:${PORT}`);
});
