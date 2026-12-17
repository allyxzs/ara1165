
export interface Entrada { careHours: number; breaks: number; sleep: number }
export interface Texto { en: string; pt: string; es: string }
export interface Resultado {
  score: number; headline: Texto; items: Texto[];
  metrics: Record<string, number>; suggestedBreaks: number;
}
export function analisar(e: Entrada): Resultado {
  if (!(e.careHours >= 0 && e.careHours <= 24)) throw new Error("careHours must be 0-24");
  if (!(e.breaks >= 0 && e.breaks <= 12)) throw new Error("breaks must be 0-12");
  if (!(e.sleep >= 0 && e.sleep <= 16)) throw new Error("sleep must be 0-16");
  let score = 100 - Math.max(0, e.careHours - 8) * 6 - Math.max(0, 6 - e.sleep) * 8
    + Math.min(e.breaks, 6) * 4 - (e.breaks === 0 ? 15 : 0);
  score = Math.max(0, Math.min(100, Math.round(score)));
  const suggestedBreaks = Math.ceil(e.careHours / 2);
  const headline: Texto = score >= 80
    ? { en: "A balanced canopy today", pt: "Uma copa equilibrada hoje", es: "Una copa equilibrada hoy" }
    : score >= 55
      ? { en: "Some leaves need shade", pt: "Algumas folhas precisam de sombra", es: "Algunas hojas necesitan sombra" }
      : { en: "Time to share the load", pt: "Hora de dividir a carga", es: "Hora de compartir la carga" };
  const items: Texto[] = [
    { en: `Aim for about ${suggestedBreaks} short breaks across the care day.`,
      pt: `Busque cerca de ${suggestedBreaks} pausas curtas ao longo do dia de cuidado.`,
      es: `Busca unas ${suggestedBreaks} pausas cortas durante el día de cuidado.` },
    e.sleep < 6
      ? { en: "Protect sleep tonight: hand one night task to someone else if possible.",
          pt: "Proteja o sono esta noite: passe uma tarefa noturna a outra pessoa, se possível.",
          es: "Protege el sueño esta noche: pasa una tarea nocturna a otra persona si es posible." }
      : { en: "Keep a small wind-down ritual before bed.",
          pt: "Mantenha um pequeno ritual de desaceleração antes de dormir.",
          es: "Mantén un pequeño ritual de calma antes de dormir." },
    { en: "Write tomorrow's three essential tasks; let the rest be optional.",
      pt: "Escreva as três tarefas essenciais de amanhã; o resto pode ser opcional.",
      es: "Escribe las tres tareas esenciales de mañana; el resto puede ser opcional." },
  ];
  return { score, headline, items, suggestedBreaks,
    metrics: { care_hours: e.careHours, breaks: e.breaks, sleep: e.sleep, suggested_breaks: suggestedBreaks } };
}
export function demo(): Resultado { return analisar({ careHours: 12, breaks: 2, sleep: 5.5 }); }
