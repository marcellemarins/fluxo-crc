import { interrupt } from "@langchain/langgraph";
import { PERGUNTAS_COMPETENCIA } from "../../services/competencia/graph";
import type { CompetenciaState } from "../../competenciaState";
import type { PerguntasCompetencia } from "../../services/competencia/graph";


export function Competencia(state: CompetenciaState) {

    const etapa = PERGUNTAS_COMPETENCIA[state.etapaAtual];


    const resposta = interrupt({
        texto: etapa.texto,
        tipo: etapa.tipo,
    });


    let proximaEtapa: PerguntasCompetencia;


    if(etapa.tipo === "sim_nao") {

        if(resposta === "sim") {
            proximaEtapa = etapa.sim as PerguntasCompetencia;
        }
        else {
            proximaEtapa = etapa.nao as PerguntasCompetencia;
        }


    } else {

        proximaEtapa = etapa.proxima as PerguntasCompetencia;

    }


    return {

        respostaUsuario: resposta,

        etapaAtual: proximaEtapa,

        mensagens:[
            etapa.texto
        ]
    };

}