import axios from "axios";
import { prisma } from "../prisma";
import { v4 as uuid } from "uuid";

export async function createPixPayment(
  telegramUserId: number,
  username?: string
) {
  const referenceId = uuid();

  const response = await axios.post(
    "https://appws.picpay.com/ecommerce/public/payments",
    {
      referenceId,
      callbackUrl: process.env.WEBHOOK_URL,
      value: 25.0,
      buyer: {
        firstName: username || "Telegram",
        document: "00000000000",
        email: `${referenceId}@telegram.com`
      }
    },
    {
      headers: {
        "x-picpay-token": process.env.PICPAY_TOKEN
      }
    }
  );

  await prisma.payment.create({
    data: {
      referenceId,
      telegramUserId,
      username,
      value: 25.0
    }
  });

  return response.data.qrcode.content;
}
