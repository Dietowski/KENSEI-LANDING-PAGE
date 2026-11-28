const PILLARS = [
    {
        number: "01",
        title: "PARA O PROFESSOR",
        text: "Turmas, horários, faixas e convites em um painel simples. Menos tempo organizando, mais tempo ensinando.",
    },
    {
        number: "02",
        title: "PARA O ALUNO",
        text: "Cada aula vira XP. Cada XP aproxima o próximo nível, a próxima faixa e uma posição melhor no ranking.",
    },
    {
        number: "03",
        title: "PARA A ACADEMIA",
        text: "Feed, ranking e histórico criam comunidade. Aluno que vê a própria evolução treina mais e fica mais tempo.",
    },
];

export default function Proposta() {
    return (
        <section className="section proposta" id="proposta" aria-labelledby="proposta-title">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>A proposta
                    </p>
                    <h2 id="proposta-title">
                        O TREINO ACONTECE NA ACADEMIA.
                        <br />
                        <span>O PROGRESSO PRECISA SER VISTO.</span>
                    </h2>
                    <p className="section-lead">
                        Planilhas, grupos de WhatsApp e a memória do professor não mostram a
                        evolução do aluno. O KENSEI reúne a rotina da academia em um só app — para
                        quem ensina e para quem treina.
                    </p>
                </div>

                <div className="proposal-grid">
                    <blockquote className="proposal-quote reveal">
                        <p>
                            “Quem treina quer ver resultado.
                            <br />
                            Quem ensina quer acompanhar.”
                        </p>
                        <cite>— A ideia por trás do KENSEI</cite>
                    </blockquote>

                    <ol className="pillars">
                        {PILLARS.map((pillar) => (
                            <li className="reveal" key={pillar.number}>
                                <span className="pillar-number">{pillar.number}</span>
                                <div>
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
