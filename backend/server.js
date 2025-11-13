// backend/server.js - Backend Alebrijes + PayPal (CommonJS)

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
const PAYPAL_API =
  process.env.PAYPAL_API || "https://api-m.sandbox.paypal.com";

if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) {
  console.error(
    "❌ Faltan PAYPAL_CLIENT_ID o PAYPAL_SECRET en el archivo .env"
  );
}

// Ruta simple para probar backend
app.get("/", (req, res) => {
  res.send("✅ Backend Alebrijes + PayPal OK");
});

// ================== FUNCIONES PAYPAL ==================

async function getAccessToken() {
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
  console.log("🔑 Respuesta de PayPal al pedir token:", data);

  if (!response.ok) {
    console.error("❌ Error obteniendo access token de PayPal:", data);
    throw new Error("No se pudo obtener access token de PayPal");
  }

  return data.access_token;
}

// ================== CREAR ORDEN ==================

app.post("/api/paypal/create-order", async (req, res) => {
  try {
    const { total } = req.body; // total viene desde React
    console.log("💰 Creando orden PayPal por total:", total);

    const accessToken = await getAccessToken();

    const response = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "MXN",
              value: total.toString(),
            },
          },
        ],
        application_context: {
          brand_name: "Alebrijes",
          landing_page: "LOGIN",
          user_action: "PAY_NOW",
          return_url: "http://localhost:3000/paypal-success",
          cancel_url: "http://localhost:3000/paypal-cancel",
        },
      }),
    });

    const data = await response.json();
    console.log("🧾 Respuesta de PayPal al crear orden:", data);

    // Si PayPal respondió error o no mandó links
    if (!response.ok || !data.links) {
      console.error("❌ Error de PayPal al crear orden:", data);
      return res.status(500).json({
        error: "paypal_error",
        details: data,
      });
    }

    const approvalLink = data.links.find(
      (link) => link.rel === "approve"
    )?.href;

    return res.json({
      id: data.id,
      approvalLink,
    });
  } catch (error) {
    console.error("Error creando orden PayPal:", error);
    return res
      .status(500)
      .json({ error: "Error al crear la orden de PayPal" });
  }
});

// ================== CAPTURAR ORDEN ==================

app.post("/api/paypal/capture-order", async (req, res) => {
  try {
    const { orderID } = req.body;
    console.log("📦 Capturando orden PayPal:", orderID);

    const accessToken = await getAccessToken();

    const response = await fetch(
      `${PAYPAL_API}/v2/checkout/orders/${orderID}/capture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const data = await response.json();
    console.log("📦 Respuesta de PayPal al capturar orden:", data);

    return res.json(data);
  } catch (error) {
    console.error("Error capturando orden PayPal:", error);
    return res
      .status(500)
      .json({ error: "Error al capturar la orden de PayPal" });
  }
});

// ================== ARRANCAR SERVIDOR ==================

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend PayPal escuchando en http://localhost:${PORT}`);
});

