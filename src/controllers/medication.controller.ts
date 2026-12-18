import { existsSync, unlinkSync } from "node:fs";
import { Request, Response } from "express";
import medicationService from "../services/medication.service";
import { BadRequestError, UnprocessableEntityError } from "../errors/HttpError";
import { hasValidImageSignature } from "../middlewares/upload";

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

function uploadPhoto(req: Request, res: Response) {
  const filePath = req.file?.path;

  try {
    const numericId = parseId(req.params.id);

    if (!req.file) {
      throw new UnprocessableEntityError("Nenhum arquivo enviado");
    }

    if (!hasValidImageSignature(req.file.path, req.file.mimetype)) {
      throw new BadRequestError(
        "Tipo de arquivo não permitido. O conteúdo deve ser uma imagem JPEG ou PNG válida.",
      );
    }

    const photoUrl = `/uploads/${req.file.filename}`;
    const updated = medicationService.updatePhoto(numericId, photoUrl);
    return res.status(200).json(updated);
  } catch (error) {
    if (filePath && existsSync(filePath)) {
      unlinkSync(filePath);
    }
    throw error;
  }
}

export default {
  getAll,
  getById,
  prescribe,
  suspend,
  uploadPhoto,
};
