import { Annotation, MessagesAnnotation } from "@langchain/langgraph";
import type {PerguntasCompetencia} from "./services/competencia/graph";

export const CompetenciaState = Annotation.Root({

  etapaAtual: Annotation<PerguntasCompetencia>({
    reducer: (_, v) => v,
    default: () => "pergunta1"
  }),

  respostaUsuario: Annotation<string>({
    reducer: (_, v) => v,
    default: () => ""
  }),

  mensagens: Annotation<string[]>({
    reducer: (a,b)=>a.concat(b),
    default: ()=>[]
  })

});

export type CompetenciaState = typeof CompetenciaState.State;