export type medicationRow = {
  id: number;
  patient_name: string;
  medication_name: string;
  dosage: string;
  route: string;
  scheduled_at: string;
  notes: string | null;
  photo_url: string | null;
};

export type createMedication = {
  patientName: string;
  medicationName: string;
  dosage: string;
  route: string;
  scheduledAt: string;
  notes?: string;
};
