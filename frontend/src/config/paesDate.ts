// Próxima PAES que muestra la app (portada y banner de cuenta regresiva).
// PAES de Invierno 2027 (Proceso de Admisión 2028). Al 18-dic-2026 DEMRE aún no publica la fecha:
// se usa una estimación (la de 2026 fue lunes 15 a miércoles 17 de junio). Cuando DEMRE la publique,
// actualizar DATE y poner CONFIRMED = true. Fuente: https://demre.cl/proceso-admision/prueba-invierno
export const NEXT_PAES = {
  NAME: 'PAES de Invierno 2027',
  DATE: '2027-06-14T00:00:00',
  LABEL: '14 de junio de 2027',
  CONFIRMED: false,
};

export function daysUntilNextPaes(now: Date = new Date()): number {
  const diff = new Date(NEXT_PAES.DATE).getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}
