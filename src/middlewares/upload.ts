import { randomUUID } from "node:crypto";
import { mkdirSync, openSync, readSync, closeSync } from "node:fs";
import { join } from "node:path";
import multer from "multer";
import { BadRequestError } from "../errors/HttpError";

const UPLOADS_DIR = join(process.cwd(), "uploads");
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const extension = ALLOWED_MIME_TYPES[file.mimetype];
    if (!extension) {
      return cb(new BadRequestError("Tipo de arquivo não permitido. Envie JPEG ou PNG."), "");
    }
    cb(null, `${randomUUID()}${extension}`);
  },
});

const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  if (!ALLOWED_MIME_TYPES[file.mimetype]) {
    return cb(new BadRequestError("Tipo de arquivo não permitido. Envie apenas JPEG ou PNG."));
  }
  cb(null, true);
};

export function hasValidImageSignature(filePath: string, mimetype: string): boolean {
  const buffer = Buffer.alloc(4);
  const fd = openSync(filePath, "r");
  try {
    const bytesRead = readSync(fd, buffer, 0, 4, 0);
    if (bytesRead < 4) return false;
  } finally {
    closeSync(fd);
  }

  if (mimetype === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (mimetype === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  return false;
}

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});
