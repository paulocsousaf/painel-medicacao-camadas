import { Request, Response } from "express";
import medicationService from "../services/medication.service";
import { BadRequestError } from "../errors/HttpError";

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

function parseId(id: unknown): number {
  if (typeof id !== "string") {
    throw new BadRequestError("id inválido");
  }

  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw new BadRequestError("id inválido");
  }

  return numericId;
}

// funções controller:

function getAll(_req: Request, res: Response) {
  const medicationsOrder = medicationService.findAll();
  return res.status(200).json(medicationsOrder);
}

function getById(req: Request, res: Response) {
  const numericId = parseId(req.params.id);
  const medication = medicationService.findById(numericId);
  return res.status(200).json(medication);
}

function prescribe(req: Request, res: Response) {
  const medication = req.body;
  const problem = validateInput(medication);

  if (problem) {
    throw new BadRequestError(problem);
  }

  const created = medicationService.create(medication);
  return res.status(201).json(created);
}

function suspend(req: Request, res: Response) {
  const numericId = parseId(req.params.id);
  medicationService.deleteMedication(numericId);
  return res.status(204).end();
}

export default {
  getAll,
  getById,
  prescribe,
  suspend,
};
