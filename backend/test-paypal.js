const dotenv = require("dotenv");
dotenv.config();

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
const PAYPAL_API = process.env.PAYPAL_API || "https://api-m.sandbox.paypal.com";

console.log(
  "CLIENT_ID:",
  PAYPAL_CLIENT_ID ? PAYPAL_CLIENT_ID.slice(0, 10) + "..." : "NO DEFINIDO"
);
console.log(
  "SECRET:",
  PAYPAL_SECRET ? PAYPAL_SECRET.slice(0, 10) + "..." : "NO DEFINIDO"
);

(async () => {
  try {
    const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString(
      "base64"
    );
    const response = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    });

    const data = await response.json();
    console.log("Respuesta de PayPal al pedir token:");
    console.log(data);
  } catch (err) {
    console.error("ERROR pidiendo token a PayPal:", err);
  }
})();
