// Modelos de Claude centralizados. claude-sonnet-4-5 se retiró el 30-nov-2026
// (la API responde 404). Si Anthropic retira otro, cambia ANTHROPIC_SONNET_MODEL
// en Vercel y redeploy; no hace falta tocar código.
export const MODELO_SONNET =
  process.env.ANTHROPIC_SONNET_MODEL?.trim() || "claude-sonnet-4-6";
