import { LegacyAPI, legacyUrl } from "@olula/lib/api/legacy_api.ts";

export type CentroVenta = {
  codcentro: string;
  descripcion: string | null;
  localizacion: string | null;
};

// Centros de venta definidos en Eneboo (Facturación > Centros de venta), API fun_vbarba vb_centrosventa_api
export const getCentrosVenta = async (): Promise<CentroVenta[]> => {
  const respuesta = await LegacyAPI.get<{ data: CentroVenta[] }>(
    legacyUrl("vb_centrosventa", { params: { fields: ["codcentro", "descripcion", "localizacion"] } }),
    "Error al cargar los centros de venta",
  );
  return respuesta.data ?? [];
};
