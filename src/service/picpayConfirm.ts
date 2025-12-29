import axios from "axios";

export async function confirmPicPayPayment(referenceId: string) {
  const response = await axios.get(
    `https://appws.picpay.com/ecommerce/public/payments/${referenceId}/status`,
    {
      headers: {
        "x-picpay-token": process.env.PICPAY_TOKEN
      }
    }
  );

  return response.data.status;
}