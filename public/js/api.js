/**
 * ============================================================
 * CAMADA DE COMUNICAÇÃO
 * ------------------------------------------------------------
 * Único arquivo autorizado a chamar `fetch`.
 * ============================================================
 */

const MEDICATIONS_URL = "/api/medications";

async function buildApiError(response, fallbackMessage) {
  const body = await response.json().catch(() => null);
  const message = body?.error?.message ?? body?.error ?? fallbackMessage;
  const error = new Error(message);
  error.body = body ?? {
    error: {
      message: fallbackMessage,
      statusCode: response.status,
      details: null,
    },
  };
  return error;
}

export async function listMedications() {
  const response = await fetch(MEDICATIONS_URL);

  if (!response.ok) {
    throw await buildApiError(response, "Erro ao buscar medicamentos");
  }

  return response.json();
}

export async function createMedication(medication) {
  const response = await fetch(MEDICATIONS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(medication),
  });

  if (!response.ok) {
    throw await buildApiError(response, "Erro ao cadastrar prescrição");
  }

  return response.json();
}

export async function getMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`);

  if (!response.ok) {
    throw await buildApiError(response, `Erro ${response.status}: Falha ao buscar medicamento`);
  }

  return response.json();
}

export async function removeMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw await buildApiError(response, `Erro ${response.status}: Falha ao remover medicamento`);
  }
}

export async function uploadMedicationPhoto(id, file) {
  const formData = new FormData();
  if (file) {
    formData.append("photo", file);
  }

  const response = await fetch(`${MEDICATIONS_URL}/${id}/photo`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw await buildApiError(response, `Erro ${response.status}: Falha ao enviar foto`);
  }

  return response.json();
}
