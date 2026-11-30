import { useState } from "react";

const FAQ_ITEMS = [
    {
        question: "O KENSEI é gratuito?",
        answer: "O app está em desenvolvimento. Os planos para alunos e academias serão anunciados no lançamento. O download será liberado em breve.",
    },
    {
        question: "Preciso de convite para entrar?",
        answer: "Sim. O aluno entra na academia pelo QR code ou link enviado pelo professor — assim as turmas, horários e o XP já vêm configurados.",
    },
    {
        question: "Serve para qualquer arte marcial?",
        answer: "Sim. O KENSEI já vem com 10 modalidades — como Jiu-Jitsu, Muay Thai, Boxe, MMA e Karatê — e permite personalizar as faixas de cada academia.",
    },
    {
        question: "Como o aluno ganha XP?",
        answer: "Registrando a presença na aula pelo horário da turma e também adicionando atividades extras, como treinos, provas e eventos.",
    },
    {
        question: "Quando o app estará disponível?",
        answer: "Estamos na fase final de desenvolvimento. Este site e o botão de download são uma prévia: ao tocar em “Baixar”, você verá o aviso de lançamento.",
    },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (index) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <section className="section faq" id="faq" aria-labelledby="faq-title">
            <div className="container faq-grid">
                <div className="faq-head">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>Dúvidas
                    </p>
                    <h2 id="faq-title">
                        PERGUNTAS
                        <br />
                        <span>FREQUENTES.</span>
                    </h2>
                    <p className="section-lead">
                        Ainda tem alguma dúvida? Fale com a gente pelo e-mail{" "}
                        <a href="mailto:diego.pereira170311@gmail.com">diego.pereira170311@gmail.com</a>.
                    </p>
                </div>

                <div className="faq-list">
                    {FAQ_ITEMS.map((item, index) => (
                        <details key={item.question} open={openIndex === index}>
                            <summary
                                onClick={(event) => {
                                    event.preventDefault();
                                    toggle(index);
                                }}
                            >
                                <span>{item.question}</span>
                                <span className="faq-icon" aria-hidden="true"></span>
                            </summary>
                            <p>{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
