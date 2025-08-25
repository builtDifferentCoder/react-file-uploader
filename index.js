const express = require("express");
const fileUpload = require("express-fileupload");
const app = express();
const cors = require("cors");

app.use(fileUpload());
app.use(cors({ origin: "http://localhost:5173" }));
app.post("/upload", (req, res) => {
  try {
    if (!req.files || !req.files.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }
    const file = req.files.file;
    const uploadedPath = `${__dirname}/client/public/${file.name}`;
    file.mv(uploadedPath, (err) => {
      if (err) {
        return res.status(500).json({
          message: "File upload failed",
        });
      }
      return res.status(201).json({
        fileName: file.name,
        filePath: `/${file.name}`,
      });
    });
  } catch (e) {
    return res.status(500).json({
      message: "Internal server error.",
    });
  }
});
app.listen(2000, () => {
  console.log("Server is running on port 2000.");
});
