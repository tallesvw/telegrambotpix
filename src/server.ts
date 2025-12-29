import "dotenv/config"; 

import express from "express";
import { bot } from "./bot/telegram";
import { picpayWebhook } from "./webhooks/picpayWebhook";

const app = express();

app.post(
  "/webhook/picpay",
  express.raw({ type: "application/json" }),
  picpayWebhook
);

app.use(express.json());

bot.launch();

app.listen(3333, () => {
  console.log("Servidor rodando 🚀");
});
