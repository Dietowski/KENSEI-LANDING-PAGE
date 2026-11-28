const AUDIENCES = [    {
        modifier: "",
        pill: "Para alunos",
        title: (
            <>
                DA PRIMEIRA AULA
                <br />
                À PRÓXIMA FAIXA.
            </>
        ),
        steps: [
            {
                title: "ENCONTRE SUA ACADEMIA",
                text: "Baixe o app e entre com o QR code ou o link enviado pelo seu professor.",
            },
            {
                title: "TREINE E REGISTRE",
                text: "Bata o XP presencialmente na aula e registre treinos e atividades extras.",
            },
            {
                title: "SUBA NO RANKING",
                text: "Acompanhe nível, faixa, histórico e sua posição na turma e na academia.",
            },
        ],
    },
    {
        modifier: " audience-alt",
        pill: "Para professores",
        title: (
            <>
                A ACADEMIA ORGANIZADA.
                <br />
                TURMA POR TURMA.
            </>
        ),
        steps: [
            {
                title: "CRIE SUA ACADEMIA",
                text: "Cadastre a academia, escolha a modalidade e personalize faixas e XP.",
            },
            {
                title: "ORGANIZE AS TURMAS",
                text: "Monte turmas, horários e a agenda de aulas em poucos minutos.",
            },
            {
                title: "CONVIDE E ACOMPANHE",
                text: "Gere convites por QR code e acompanhe a evolução de cada aluno.",
            },
        ],
    },
];

export default function ComoFunciona() {
    return (
        <section
            className="section como-funciona"
            id="como-funciona"
            aria-labelledby="como-title"
        >
            <div className="container">
                <div className="section-head section-head-center">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>Como funciona
                    </p>
                    <h2 id="como-title">
                        UM APP. DOIS LADOS.
                        <br />
                        <span>A MESMA EVOLUÇÃO.</span>
                    </h2>
                    <p className="section-lead">
                        Do primeiro cadastro ao próximo grau, tudo acontece em poucos toques.
                    </p>
                </div>

                <div className="audience-grid">
                    {AUDIENCES.map((audience) => (
                        <article
                            className={`audience${audience.modifier} reveal`}
                            key={audience.pill}
                        >
                            <div className="audience-head">
                                <span className="audience-pill">{audience.pill}</span>
                                <h3>{audience.title}</h3>
                            </div>
                            <ol className="steps">
                                {audience.steps.map((step, index) => (
                                    <li key={step.title}>
                                        <span className="step-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div>
                                            <h4>{step.title}</h4>
                                            <p>{step.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
