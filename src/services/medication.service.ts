import { db } from "../database";
import { medicationRow } from "../types/medications.types";

function toMedicationJson(row: medicationRow) {
  return {
    id: row.id,
    patientName: row.patient_name,
    medicationName: row.medication_name,
    dosage: row.dosage,
    route: row.route,
    scheduledAt: row.scheduled_at,
    notes: row.notes,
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
  const medicationOrder = db.prepare(`SELECT * FROM medication_orders WHERE id = ?`).get(id) as medicationRow | undefined
	
	if(!medicationOrder){
		return null
	}
	return toMedicationJson(medicationOrder)
}

export default {
	findAll,
	findById,
}
