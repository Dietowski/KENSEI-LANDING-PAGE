import { ArrowRight, CheckIcon, ChevronRight } from "./icons";

const CHECKLIST = [
    "Cadastro da academia em minutos",
    "Turmas, horários e agenda de aulas",
    "Convites por QR code ou link",
    "XP e faixas personalizados por modalidade",
    "Acompanhamento de alunos e ranking",
];

const TURMAS = [
    {
        badge: "T2",
        nome: "TURMA 2",
        meta: "12 ALUNOS • 3 AULAS",
        dias: "SEG 19:00 • QUA 20:30 • SEX 19:00",
    },
    {
        badge: "IN",
        nome: "INICIANTE",
        meta: "8 ALUNOS • 2 AULAS",
        dias: "TER 18:00 • QUI 18:00",
    },
    {
        badge: "CP",
        nome: "COMPETIÇÃO",
        meta: "6 ALUNOS • 4 AULAS",
        dias: "SEG 06:00 • TER 06:00 • QUI 06:00",
    },
];

export default function Academias({ onDownload }) {
    return (
        <section className="section academias" id="academias" aria-labelledby="academias-title">
            <div className="container split">
                <div className="split-copy">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>Para professores e academias
                    </p>
                    <h2 id="academias-title">
                        A ACADEMIA INTEIRA
                        <br />
                        <span>NA PALMA DA MÃO.</span>
                    </h2>
                    <p className="section-lead">
                        Do convite do novo aluno ao acompanhamento de quem está pronto para a
                        próxima faixa. O KENSEI organiza a academia sem complicar a sua aula.
                    </p>

                    <ul className="checklist">
                        {CHECKLIST.map((item) => (
                            <li key={item}>
                                <span className="check">
                                    <CheckIcon />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>

                    <button
                        className="btn btn-primary js-download"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={onDownload}
                    >
                        Quero para minha academia
                        <ArrowRight />
                    </button>
                </div>

                <div className="dash-wrap reveal">
                    <div className="dash-window">
                        <div className="dash-top">
                            <span className="dash-dots" aria-hidden="true">
                                <i></i>
                                <i></i>
                                <i></i>
                            </span>
                            <span className="dash-title">TURMAS</span>
                            <span className="dash-live">
                                <i></i>AO VIVO
                            </span>
                        </div>
                        <div className="dash-body">
                            <div className="dash-new">+ NOVA TURMA</div>

                            {TURMAS.map((turma) => (
                                <div className="dash-row" key={turma.badge}>
                                    <span className="dash-badge">{turma.badge}</span>
                                    <div className="dash-info">
                                        <strong>{turma.nome}</strong>
                                        <small>{turma.meta}</small>
                                        <span className="dash-days">{turma.dias}</span>
                                    </div>
                                    <ChevronRight className="dash-chevron" />
                                </div>
                            ))}

                            <div className="dash-today">
                                <div>
                                    <span className="dash-today-label">HOJE NA ACADEMIA</span>
                                    <strong>14 ALUNOS BATERAM XP</strong>
                                </div>
                                <div className="dash-avatars" aria-hidden="true">
                                    <i>JS</i>
                                    <i>MA</i>
                                    <i>+9</i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="dash-float" aria-hidden="true">
                        <strong>3</strong>
                        <span>AULAS HOJE</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
