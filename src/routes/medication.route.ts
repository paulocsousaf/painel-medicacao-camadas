import { Router } from "express";
import controller from "../controllers/medication.controller";

const router = Router();

router.get("/", (req, res) => {
  controller.getAll(req, res);
});

router.get("/:id", (req, res) => {
  controller.getById(req, res);
});

router.post("/", (req, res) => {
  controller.prescribe(req, res);
});

router.delete('/:id', (req, res) =>{
  controller.suspend(req, res)
})

export default router;
