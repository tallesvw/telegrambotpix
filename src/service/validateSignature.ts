import crypto from "crypto";

export function validatePicPaySignature(
  rawBody: string,
  signature: string
) {
  const hash = crypto
    .createHmac("sha256", process.env.PICPAY_SELLER_TOKEN!)
    .update(rawBody)
    .digest("hex");

  return hash === signature;
}
