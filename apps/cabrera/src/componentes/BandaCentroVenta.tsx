import { centroVenta } from "@olula/lib/api/centro_venta.ts";
import { useEffect, useState } from "react";
import "./BandaCentroVenta.css";

// Franja "CENTRO DE VENTA ..." bajo la cabecera si este equipo tiene centro de venta (como en los maestros de Eneboo).
// Usa el punto de extensión Componentes.banda_aviso de la plantilla (div.banda-aviso-app).
export const BandaCentroVenta = () => {
  const [centro, setCentro] = useState<string | null>(centroVenta.obtener());

  useEffect(() => {
    const actualizar = () => setCentro(centroVenta.obtener());
    window.addEventListener("centro-venta-cambiado", actualizar);
    window.addEventListener("storage", actualizar);
    return () => {
      window.removeEventListener("centro-venta-cambiado", actualizar);
      window.removeEventListener("storage", actualizar);
    };
  }, []);

  if (!centro) return null;

  return (
    <div className="banda-aviso-app banda-centro-venta" role="status">
      CENTRO DE VENTA {centro}
    </div>
  );
};
