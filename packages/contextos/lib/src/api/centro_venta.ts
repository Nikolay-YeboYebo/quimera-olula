// Centro de venta de este equipo (vbarba: centros de venta Cash en la BD de Cabrera).
// Se guarda en el navegador (es del equipo, no del usuario: no se borra al cerrar sesión) y se envía a las APIs en
// la cabecera X-Centro-Venta, para que trabajen como lo hace Eneboo en un equipo de ese centro.
// La web legacy (legacy/libs/core/lib/API.js) lee la misma clave.
const CLAVE = "centro-venta";

export const centroVenta = {
    obtener: (): string | null => {
        try {
            return localStorage.getItem(CLAVE);
        } catch {
            return null;
        }
    },
    establecer: (codCentro: string) => {
        localStorage.setItem(CLAVE, codCentro);
        window.dispatchEvent(new Event("centro-venta-cambiado"));
    },
    quitar: () => {
        localStorage.removeItem(CLAVE);
        window.dispatchEvent(new Event("centro-venta-cambiado"));
    },
};

export const cabeceraCentroVenta = (): Record<string, string> => {
    const codCentro = centroVenta.obtener();
    return codCentro ? { "X-Centro-Venta": codCentro } : {};
};
