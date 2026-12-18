/**
 * Formata erros retornados pela API no contrato:
 * { error: { message, statusCode, details } }
 */
export function renderApiError(body) {
  const error = body?.error;

  if (!error) {
    return "Erro inesperado ao comunicar com o servidor.";
  }

  const message = error.message || "Erro na requisição.";
  const details = error.details;

  if (Array.isArray(details) && details.length > 0) {
    const fields = details
      .map((item) => {
        if (typeof item === "string") return item;
        if (item?.field && item?.message) return `${item.field}: ${item.message}`;
        return item?.message ?? String(item);
      })
      .join(" | ");

    return `${message} — ${fields}`;
  }

  return message;
}
