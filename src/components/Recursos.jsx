const FEATURES = [
    {
        title: "XP & NÍVEIS",
        text: "Cada treino vale XP. O professor define o valor da aula e de atividades extras; o aluno vê o progresso crescer.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
            </svg>
        ),
    },
    {
        title: "FAIXAS & MODALIDADES",
        text: "Dez modalidades e faixas personalizáveis. Do branco ao preto, cada academia define sua própria jornada.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 8h18M3 8v8h18V8M7 8v8M17 8v8M3 12h18" />
            </svg>
        ),
    },
    {
        title: "RANKING",
        text: "Disputa saudável por turma e geral da academia. Quem treina mais aparece no topo.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
            </svg>
        ),
    },
    {
        title: "FEED DA ACADEMIA",
        text: "Conquistas, subidas de nível e atividades extras viram comunidade com curtidas e reações.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
                <path d="M8 9h8M8 13h5" />
            </svg>
        ),
    },
    {
        title: "CONVITE POR QR CODE",
        text: "O professor gera um convite e o aluno entra na academia em segundos, sem digitar códigos.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 19h2v2h-2z" />
            </svg>
        ),
    },
    {
        title: "HISTÓRICO & EXTRAS",
        text: "Aulas, atividades extras e XP no período em um histórico claro: semana, mês ou tudo.",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7M3 3v6h6" />
                <path d="M12 7v5l3 2" />
            </svg>
        ),
    },
];

export default function Recursos() {
    return (
        <section className="section recursos" id="recursos" aria-labelledby="recursos-title">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>Recursos
                    </p>
                    <h2 id="recursos-title">
                        TUDO O QUE A ACADEMIA
                        <br />
                        <span>PRECISA TER NA MÃO.</span>
                    </h2>
                </div>

                <div className="feature-grid">
                    {FEATURES.map((feature) => (
                        <article className="feature reveal" key={feature.title}>
                            <span className="feature-icon">{feature.icon}</span>
                            <h3>{feature.title}</h3>
                            <p>{feature.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
