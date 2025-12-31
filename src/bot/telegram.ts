import { Telegraf } from "telegraf";
import { prisma } from "../prisma";

export const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);

bot.on("chat_member", async (ctx) => {
  const update = ctx.update.chat_member;

  if (update.new_chat_member.status === "member") {
    const inviteLink = update.invite_link?.invite_link;
    if (!inviteLink) return;

    const payment = await prisma.payment.findFirst({
      where: {
        inviteLink,
        usedInvite: false
      }
    });

    if (!payment) return;

    await ctx.telegram.revokeChatInviteLink(
      process.env.GROUP_ID!,
      inviteLink
    );

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        usedInvite: true
      }
    });
  }
});
