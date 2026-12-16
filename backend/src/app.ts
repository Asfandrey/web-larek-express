import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(cors());

app.listen(PORT, () => {
  console.log(`Express-сервер запущен на порте ${PORT}`);
});
