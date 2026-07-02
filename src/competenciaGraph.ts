import {
  StateGraph,
  START,
  END,
  MemorySaver,
} from "@langchain/langgraph";

import { CompetenciaState } from "./competenciaState";
import { Competencia } from "./nodes/competencia/competencia";
import { Inicio } from "./nodes/competencia/inicio";

const memory = new MemorySaver();


export const CompetenciaGraph = new StateGraph(CompetenciaState)

.addNode(
    "Inicio",
    Inicio
)

.addNode(
    "Competencia",
    Competencia
)

.addEdge(
    START,
    "Inicio"
)

.addEdge(
    "Inicio",
    "Competencia"
)

.addConditionalEdges(
    "Competencia",
    (state) => state.etapaAtual,
    {
        pergunta1: "Competencia",
        pergunta1Encerra: "Competencia",
        pergunta2: "Competencia",
        pergunta2Nao: "Competencia",
        pergunta3: "Competencia",
        pergunta3Encerra: "Competencia"
    }
)

.compile({
    checkpointer: memory
});