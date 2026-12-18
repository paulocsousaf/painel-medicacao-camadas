import { NextFunction, Request, Response } from "express";
import multer from "multer";
import { HttpError } from "../errors/HttpError";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: {
        message: err.message,
        statusCode: err.statusCode,
        details: err.details ?? null,
      },
    });
  }

  if (err instanceof multer.MulterError) {
    const statusCode = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Arquivo excede o tamanho máximo permitido"
        : err.message;

    return res.status(statusCode).json({
      error: {
        message,
        statusCode,
        details: null,
      },
    });
  }

  console.error(err);

  return res.status(500).json({
    error: {
      message: "Erro interno do servidor",
      statusCode: 500,
      details: null,
    },
  });
}
