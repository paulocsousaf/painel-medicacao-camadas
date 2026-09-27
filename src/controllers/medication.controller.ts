import { Request, Response } from "express";
import medicationService from "../services/medication.service";
import { errorMonitor } from "stream";

// Funções Validadoras

const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

function isBlank(value: string): boolean {
  return typeof value !== "string" || value.trim() === "";
}

function validateInput(body: any) {
  if (isBlank(body?.patientName)) {
    return "O campo 'Paciente' não pode ser vazio";
  }

  if (isBlank(body?.medicationName)) {
    return "O campo 'Medicamento' não pode ser vazio";
  }

  if (isBlank(body?.dosage)) {
    return "O campo 'Dosagem' não pode ser vazio";
  }

  if (isBlank(body?.route)) {
    return "O campo 'Via' não pode ser vazio";
  }

  if (isBlank(body?.scheduledAt) || !ISO_DATE_TIME.test(body?.scheduledAt)) {
    return "O horário deve seguir o formato: AAAA-MM-DDTHH:MM";
  }

  return null;
}

// funções controller:

function getAll(req: Request, res: Response) {
  try {
    const medicationsOrder = medicationService.findAll();
    res.status(200).json(medicationsOrder);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro interno do Servidor" });
  }
}

function getById(req: Request, res: Response) {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({ error: "id inválido" });
    }

    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({ error: "id inválido" });
    }

    const medication = medicationService.findById(numericId);

    if (!medication) {
      return res.status(404).json({ error: "Receita não encontrada" });
    }

    return res.status(200).json(medication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno do Servidor" });
  }
}

function prescribe(req: Request, res: Response) {
  const medication = req.body;

  const problem = validateInput(medication);

  if (problem) {
    return res.status(400).json({ error: problem });
  }

  const created = medicationService.create(medication);

  res.status(201).json(created);
}

function suspend(req: Request, res: Response){
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({ error: "id inválido" });
    }

    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({ error: "id inválido" });
    }

    const wasDeleted = medicationService.deleteMedication(numericId);

    if(!wasDeleted){
      return res.status(404).json({error: "Prescrição não encontrada"})
    }

    return res.status(204).end()
  }catch(error){
    console.error(error)
    return res.status(500).json({error: "Erro interno do servidor"})
  }
}


export default {
  getAll,
  getById,
  prescribe,
  suspend
};
