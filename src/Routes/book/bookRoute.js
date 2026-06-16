import path from "path";
import multer from "multer";
import { Router } from "express";
import addBook from "../../Controllers/books/add-book-api.js";

// multer ko banaya frontend se image ako backend ami access karane k kam

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "src/uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });
const bookRoutes = Router();
bookRoutes.post("/add-new-book", upload.single("image"), addBook);

export default bookRoutes;