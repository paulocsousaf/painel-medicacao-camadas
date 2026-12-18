import { z } from "zod";

const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export const createMedicationSchema = z.object({
  patientName: z
    .string("O campo 'Paciente' não pode ser vazio")
    .trim()
    .min(1, "O campo 'Paciente' não pode ser vazio"),
  medicationName: z
    .string("O campo 'Medicamento' não pode ser vazio")
    .trim()
    .min(1, "O campo 'Medicamento' não pode ser vazio"),
  dosage: z
    .string("O campo 'Dosagem' não pode ser vazio")
    .trim()
    .min(1, "O campo 'Dosagem' não pode ser vazio"),
  route: z.enum(["Oral", "Intravenosa", "Intramuscular"], {
    error: "A via deve ser 'Oral', 'Intravenosa' ou 'Intramuscular'",
  }),
  scheduledAt: z
    .string("O horário deve seguir o formato: AAAA-MM-DDTHH:MM")
    .regex(ISO_DATE_TIME, "O horário deve seguir o formato: AAAA-MM-DDTHH:MM"),
  notes: z.string().trim().optional(),
});
