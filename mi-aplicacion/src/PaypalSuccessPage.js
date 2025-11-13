import React, { useEffect, useState } from "react";

function PaypalSuccessPage() {
  const [status, setStatus] = useState("Procesando pago...");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token"); // orderID que manda PayPal

    const capturarPago = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/paypal/capture-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderID: token }),
        });

        const data = await response.json();
        console.log("Respuesta captura:", data);

        if (data.status === "COMPLETED") {
          setStatus("✅ Pago completado con éxito. ¡Gracias por tu compra!");
        } else {
          setStatus("⚠️ El pago no se completó correctamente.");
        }
      } catch (error) {
        console.error("Error al capturar pago:", error);
        setStatus("❌ Error al procesar el pago.");
      }
    };

    if (token) capturarPago();
    else setStatus("No se encontró el token de la orden.");
  }, []);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Resultado del pago con PayPal</h2>
      <p>{status}</p>
    </div>
  );
}

export default PaypalSuccessPage;
