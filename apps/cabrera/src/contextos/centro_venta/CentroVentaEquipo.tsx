import { QBoton } from "@olula/componentes/atomos/qboton.tsx";
import { centroVenta } from "@olula/lib/api/centro_venta.ts";
import { ContextoError } from "@olula/lib/contexto.ts";
import { useContext, useEffect, useState } from "react";
import "./CentroVentaEquipo.css";
import { CentroVenta, getCentrosVenta } from "./infraestructura.ts";

// Centro de venta de este equipo, como "Establecer en este equipo" de Eneboo (Facturación > Centros de venta).
// Se guarda en este navegador y la web lo envía a las APIs: con un centro Cash, la web trabaja como Cash.
export const CentroVentaEquipo = () => {
  const { intentar } = useContext(ContextoError);
  const [centros, setCentros] = useState<CentroVenta[]>([]);
  const [actual, setActual] = useState<string | null>(centroVenta.obtener());
  const [elegido, setElegido] = useState<string>(centroVenta.obtener() ?? "");

  useEffect(() => {
    intentar(async () => setCentros(await getCentrosVenta()));
  }, [intentar]);

  const nombre = (codCentro: string | null) => {
    const centro = centros.find((c) => c.codcentro === codCentro);
    return centro ? `${centro.codcentro} - ${centro.descripcion ?? ""}` : codCentro ?? "";
  };

  const establecer = () => {
    if (!elegido) return;
    centroVenta.establecer(elegido);
    setActual(elegido);
  };

  const quitar = () => {
    centroVenta.quitar();
    setActual(null);
    setElegido("");
  };

  return (
    <div className="centro-venta-equipo">
      <h2>Centro de venta de este equipo</h2>
      <p>
        Se guarda solo en este navegador. En un equipo de un centro de venta Cash, la web trabaja como Cash
        (series, cobro de las facturas de contado...). En los equipos de Cabrera no hay que poner nada.
      </p>
      <p className="centro-venta-actual">
        {actual ? `Centro de venta actual: ${nombre(actual)}` : "Este equipo no tiene centro de venta"}
      </p>
      <select value={elegido} onChange={(e) => setElegido(e.target.value)}>
        <option value="">Elegir centro de venta...</option>
        {centros.map((c) => (
          <option key={c.codcentro} value={c.codcentro}>
            {c.codcentro} - {c.descripcion ?? ""} ({c.localizacion ?? ""})
          </option>
        ))}
      </select>
      <div className="centro-venta-acciones">
        <QBoton deshabilitado={!elegido || elegido === actual} onClick={establecer}>
          Establecer en este equipo
        </QBoton>
        <QBoton variante="borde" destructivo deshabilitado={!actual} onClick={quitar}>
          Quitar el centro de este equipo
        </QBoton>
      </div>
    </div>
  );
};
