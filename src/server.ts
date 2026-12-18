import express from 'express'
import medicationsRoutes from "./routes/medication.route"
import { errorHandler } from "./middlewares/errorHandler"

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});
// Medications Routes
app.use("/api/medications", medicationsRoutes)

// Tratamento centralizado de erros (sempre por último)
app.use(errorHandler);

// Inicializa o servidor 
app.listen(PORT, () => {
  console.log(`Painel de Medicacao no ar em http://localhost:${PORT}`);
});
