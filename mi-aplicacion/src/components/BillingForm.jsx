
import React from "react";

export default function BillingForm({ billingData, onChange }) {
  const handle = (e) => onChange({ ...billingData, [e.target.name]: e.target.value });

  return (
    <div className="billing-section" style={{ background:"#f7faf9", padding:16, borderRadius:12, margin:"16px 0" }}>
      <h2 style={{ marginTop:0 }}>Datos de facturación</h2>
      <p style={{ margin:"4px 0 16px", color:"#444" }}>
        Si requieres factura, llena estos datos. Se guardarán junto con tu orden.
      </p>

      <div style={{ display:"grid", gap:12 }}>
        <label>
          RFC*
          <input name="rfc" value={billingData.rfc} onChange={handle} placeholder="XAXX010101000"
                 style={{ width:"100%", padding:10, borderRadius:8, border:"1px solid #cfd8dc" }}/>
        </label>

        <label>
          Razón social*
          <input name="razonSocial" value={billingData.razonSocial} onChange={handle} placeholder="Empresa S.A. de C.V."
                 style={{ width:"100%", padding:10, borderRadius:8, border:"1px solid #cfd8dc" }}/>
        </label>

        <label>
          Correo para la factura*
          <input type="email" name="emailFactura" value={billingData.emailFactura} onChange={handle}
                 placeholder="facturacion@ejemplo.com"
                 style={{ width:"100%", padding:10, borderRadius:8, border:"1px solid #cfd8dc" }}/>
        </label>

        <label>
          Dirección fiscal
          <textarea name="direccion" value={billingData.direccion} onChange={handle}
                    placeholder="Calle, número, colonia, ciudad, estado, CP" rows={3}
                    style={{ width:"100%", padding:10, borderRadius:8, border:"1px solid #cfd8dc" }}/>
        </label>
      </div>
    </div>
  );
}
