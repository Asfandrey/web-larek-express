import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors from "cors";
import path from "node:path";
import { PORT, DB_ADDRESS } from "./config"
import { requestLogger, errorLogger } from "./middlewares/logger";
import productRouter from "./routes/products";
import orderRouter from "./routes/orders";
import { errorHandler } from "./middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";

const app = express();

app.use(requestLogger);

app.use(cors());
app.use(express.static(path.join(__dirname, "../public")));

app.use(express.json());

app.use("/product", productRouter);
app.use("/order", orderRouter);

app.use(notFoundHandler);

app.use(errorLogger);
app.use(errorHandler);

async function startServer(): Promise<void> {
  try {
    await mongoose.connect(DB_ADDRESS);
    console.log("MongoDB успешно подключена");

    app.listen(PORT, () => {
      console.log(`Express-сервер запущен на порте ${PORT}`);
    });
  } catch (err) {
    console.error(`Ошибка запуска сервера ${err}`);
  }
}

startServer();
