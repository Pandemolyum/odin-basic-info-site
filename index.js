import http from "node:http";
import fs from "node:fs";

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");

    const url = req.url;
    if (url === "/") {
        returnRequest("./index.html", res);
    } else if (url === "/about") {
        returnRequest("./about.html", res);
    } else if (url === "/contact-me") {
        returnRequest("./contact-me.html", res);
    } else {
        returnRequest("./404.html", res);
    }
});

const port = 8080;
server.listen(port, "localhost", () => {
    console.log("listening for requests on port " + port);
});

function returnRequest(path, res) {
    fs.readFile(path, (err, data) => {
        if (err) {
            console.error(err);
            res.end();
        } else {
            res.end(data);
        }
    });
}
