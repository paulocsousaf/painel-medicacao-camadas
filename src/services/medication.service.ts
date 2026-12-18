import { db } from "../database";
import { NotFoundError } from "../errors/HttpError";
import { medicationRow, createMedication } from "../types/medications.types";

function toMedicationJson(row: medicationRow) {
  return {
    id: row.id,
    patientName: row.patient_name,
    medicationName: row.medication_name,
    dosage: row.dosage,
    route: row.route,
    scheduledAt: row.scheduled_at,
    notes: row.notes,
    photoUrl: row.photo_url,
  };
}

// Funções Service:

function findAll() {
  const medications = db
    .prepare(`SELECT * FROM medication_orders`)
    .all() as medicationRow[];
  return medications.map(toMedicationJson);
}

function findById(id: number) {
  const medicationOrder = db
    .prepare(`SELECT * FROM medication_orders WHERE id = ?`)
    .get(id) as medicationRow | undefined;

  if (!medicationOrder) {
    throw new NotFoundError("Prescrição não encontrada");
  }
  return toMedicationJson(medicationOrder);
}

function create(data: createMedication) {
  const { patientName, medicationName, dosage, route, scheduledAt, notes } = data;
  const notesIsBlank = typeof notes !== "string" || notes.trim() === "";

  // adicionar ao banco
  const result = db
    .prepare(
      `INSERT INTO medication_orders (patient_name, medication_name, dosage, route, scheduled_at, notes) VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(
      patientName.trim(),
      medicationName.trim(),
      dosage.trim(),
      route.trim(),
      scheduledAt,
      notesIsBlank ? null : notes,
    );

  // resgatar registro
  const created = db
    .prepare(`SELECT * FROM medication_orders WHERE id = ?`)
    .get(result.lastInsertRowid);
  return toMedicationJson(created as medicationRow);
}

function deleteMedication(id: number) {
  const result = db.prepare(`DELETE FROM medication_orders WHERE id = ?`).run(id);

  if (result.changes === 0) {
    throw new NotFoundError("Prescrição não encontrada");
  }
}

function updatePhoto(id: number, photoUrl: string) {
  const result = db
    .prepare(`UPDATE medication_orders SET photo_url = ? WHERE id = ?`)
    .run(photoUrl, id);

  if (result.changes === 0) {
    throw new NotFoundError("Prescrição não encontrada");
  }

  const updated = db
    .prepare(`SELECT * FROM medication_orders WHERE id = ?`)
    .get(id) as medicationRow;

  return toMedicationJson(updated);
}

export default {
  findAll,
  findById,
  create,
  deleteMedication,
  updatePhoto,
};
