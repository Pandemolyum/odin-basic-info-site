const express = require("express");
const app = express();

app.get("/", (req, res) => res.sendFile("./index.html", { root: __dirname }));
app.get("/about", (req, res) =>
    res.sendFile("./about.html", { root: __dirname }),
);
app.get("/contact-me", (req, res) =>
    res.sendFile("./contact-me.html", { root: __dirname }),
);
app.use((req, res) =>
    res.status(404).sendFile("./404.html", { root: __dirname }),
);

const PORT = 8080;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log("listening for requests on port " + PORT);
});
