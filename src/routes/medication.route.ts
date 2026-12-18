import { Router } from "express";
import controller from "../controllers/medication.controller";
import { validate } from "../middlewares/validate";
import { upload } from "../middlewares/upload";
import { createMedicationSchema } from "../validation/medications.schemas";

const router = Router();

router.get("/", (req, res) => {
  controller.getAll(req, res);
});

router.get("/:id", (req, res) => {
  controller.getById(req, res);
});

router.post("/", validate(createMedicationSchema), (req, res) => {
  controller.prescribe(req, res);
});

router.post("/:id/photo", upload.single("photo"), (req, res) => {
  controller.uploadPhoto(req, res);
});

router.delete('/:id', (req, res) =>{
  controller.suspend(req, res)
})

export default router;
