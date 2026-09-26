import express from 'express'
import medicationsRoutes  from "./routes/medication.route"
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});
// Medications Routes
app.use("/api/medications", medicationsRoutes)

// Inicializa o servidor 
app.listen(PORT, () => {
  console.log(`Painel de Medicacao no ar em http://localhost:${PORT}`);
});
