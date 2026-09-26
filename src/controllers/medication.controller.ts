import { Request, Response } from "express";
import medicationService from "../services/medication.service";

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

    if(typeof id !== "string"){ 
      return res.status(400).json({error: "id inválido"})
    }

    const numericId = Number(id)

    if(!Number.isInteger(numericId) || numericId <= 0){
      return res.status(400).json({error: "id inválido"})
    }

    const medication = medicationService.findById(numericId)
    
    if (!medication) {
      return res.status(404).json({ error: "Receita não encontrada" });
    }

    return res
      .status(200)
      .json(medication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno do Servidor" });
  }
}


export default {
  getAll,
  getById,
}

