import express from "express";

import bodyParser from "body-parser";
import qrcode from "qrcode";

const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
  const url = req.body.url;

  qrcode.toDataURL(url, function (err, dataUrl) {
    res.render("index.ejs", { qr_code: dataUrl });
  });
});

app.get("/", (req, res) => {
  res.render("index.ejs", { qr_code: null });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
