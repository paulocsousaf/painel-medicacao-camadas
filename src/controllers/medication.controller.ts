import { Request, Response } from "express";
import medicationService from "../services/medication.service";
import { BadRequestError } from "../errors/HttpError";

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
  const created = medicationService.create(req.body);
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
