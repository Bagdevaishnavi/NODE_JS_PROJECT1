import { Router } from "express";
import {
  createBook,
  deleteBook,
  getAllBook,
  getBook,
  updateBook,
} from "../controllers/book.controller.js";


import { BookValidation } from "../middleware/express.middleware.js";

const bookRouter = Router();

bookRouter.get("/", getAllBook);

bookRouter.get("/:id", getBook);

bookRouter.post("/", BookValidation, createBook);

bookRouter.delete("/:id", deleteBook);

bookRouter.patch("/:id", updateBook);

export default bookRouter;