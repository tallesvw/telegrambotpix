import type { Request, Response } from "express";
import { validatePicPaySignature } from "../service/validateSignature";
import { prisma } from "../prisma";
import { confirmPicPayPayment } from "../service/picpayConfirm";
import { bot } from "../bot/telegram";

export async function picpayWebhook(req: Request, res: Response) {
  const signature = req.headers["x-picpay-signature"] as string;
  const rawBody = req.body.toString();

  const isValid = validatePicPaySignature(rawBody, signature);
  if (!isValid) {
    return res.status(401).json({ error: "Assinatura inválida" });
  }

  const data = JSON.parse(rawBody);
  const { referenceId } = data;

  const payment = await prisma.payment.findUnique({
    where: { referenceId },
  });

  if (!payment) return res.sendStatus(404);

  if (payment.status === "PAID") {
    return res.sendStatus(200);
  }

  const status = await confirmPicPayPayment(referenceId);

  if (status === "paid") {
    await prisma.payment.update({
      where: { referenceId },
      data: {
        status: "PAID",
        paidAt: new Date(),
      },
    });

    const invite = await bot.telegram.createChatInviteLink(
      process.env.GROUP_ID!,
      {
        member_limit: 1,
        expire_date: Math.floor(Date.now() / 1000) + 60 * 10,
      }
    );
    await prisma.payment.update({
      where: { referenceId },
      data: {
        inviteLink: invite.invite_link,
      },
    });

    await bot.telegram.sendMessage(
      payment.telegramUserId,
      `🎉 Pagamento confirmado!\n\n` +
        `Aqui está seu acesso ao Grupo VIP 🚀\n\n` +
        `🔗 ${invite.invite_link}\n\n` +
        `⚠️ Link válido por 10 minutos`
    );
  }

  return res.sendStatus(200);
}
