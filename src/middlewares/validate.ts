import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { BadRequestError } from "../errors/HttpError";

export function validate(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      throw new BadRequestError("Dados inválidos", details);
    }

    req.body = result.data;
    next();
  };
}
