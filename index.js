import express from "express";
import cookieParser from "cookie-parser";
import 'dotenv/config'
import db from "./configs/database.js";

import userRouter from "./Routers/user.route.js";
import bookRouter from "./Routers/book.route.js";

const app = express();
const port = process.env.PORT || 8081;

app.use(express.json());
app.use(cookieParser());

app.use("/api/user", userRouter);
app.use("/api/book", bookRouter);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server started successfully",
  });
});

app.listen(port, async (error) => {
  if (error) {
    console.log(error.message);
    return;
  }

  console.log(`Server started on http://localhost:${port}`);

  await db();
});