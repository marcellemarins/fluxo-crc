import type { CompetenciaState } from "../../competenciaState";

export const PERGUNTAS_COMPETENCIA = {
    
    pergunta1: {
        texto: 
        `
        •Sua dúvida ou problema é sobre algum destes assuntos?
        •Aposentadoria, INSS, pensão por morte, BPC ou LOAS;
        •Bolsa Família;
        •ENEM;
        •Concurso público federal;
        •Problema envolvendo as Forças Armadas;
        •Processo que está na Justiça Federal;
        •Problema com a Caixa Econômica Federal ou com os Correios.
        `
        ,
        obrigatoria: true,
        tipo: "sim_nao",
        sim: "pergunta1Encerra",
        nao: "pergunta2",
        proxima: "",
    },
    pergunta1Encerra:{
        texto: "Entendi! Esses assuntos normalmente são atendidos pela Defensoria Pública da União (DPU), e não pela Defensoria Pública do Estado. Posso informar como você pode procurar o atendimento adequado. Encerrar o fluxo da DPRJ.",
        obrigatoria: true,
        tipo: "texto",
        proxima: "",
    },
    pergunta2:{
        texto: "O seu problema é relacionado ao trabalho ou ao emprego? Por exemplo: demissão, carteira assinada, verbas trabalhistas, horas extras, férias ou direitos trabalhistas.",
        obrigatoria: true,
        tipo: "sim_nao",
        sim: "pergunta3",
        nao: "pergunta2Nao",
        proxima: "",
    },
    pergunta2Nao:{
        texto: "",
        tipo: "texto",
        proxima: "cadastro",
    },
    pergunta3:{
        texto: 
        `
        Você é:

        •Servidor público estadual ou municipal;
        •Estagiário de órgão público estadual ou municipal;
        •Prestador de serviço.
        `
        ,
        tipo: "sim_nao",
        sim: "cadastro",
        nao: "pergunta3Encerra",
        proxima: "",
    },
    pergunta3Encerra:{
        texto:"Entendi! Em geral, questões trabalhistas são atendidas pela Justiça do Trabalho e pela Defensoria Pública da União. Posso orientar você sobre o atendimento mais adequado. Encerrar o fluxo da DPRJ.",
        tipo: "texto",
        proxima: "",
    }
    
} as const;

export type PerguntasCompetencia = keyof typeof PERGUNTAS_COMPETENCIA;