import { BellIcon, ChevronRight, FistIcon, HistoryIcon, MenuIcon, SettingsIcon } from "./icons";

const TABS = [
    { id: "feed", label: "FEED" },
    { id: "horarios", label: "HORÁRIOS" },
    { id: "ranking", label: "RANKING" },
];

const SCHEDULES = [
    { dia: "SEG", hora: "19:00", turma: "TURMA 2", modalidade: "MUAY THAI" },
    { dia: "QUA", hora: "20:30", turma: "TURMA 2", modalidade: "MUAY THAI" },
    { dia: "SEX", hora: "19:00", turma: "INICIANTE", modalidade: "MUAY THAI" },
];

export default function PhoneMockup({ activeTab, onTabChange }) {
    const handleTabKeyDown = (event, index) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = TABS[(index + direction + TABS.length) % TABS.length];

        onTabChange(next.id);
        document.getElementById(`tab-${next.id}`)?.focus();
    };

    return (
        <div className="phone-shell">
            <div className="phone-speaker" aria-hidden="true"></div>
            <div className="phone-screen">
                <div className="app-status" aria-hidden="true">
                    <span>9:41</span>
                    <span className="app-status-icons">
                        <i></i>
                        <i></i>
                        <i></i>
                    </span>
                </div>

                <div className="app-header">
                    <MenuIcon />
                    <span>@VM FIGHT</span>
                    <span className="app-header-actions" aria-hidden="true">
                        <BellIcon />
                        <SettingsIcon />
                    </span>
                </div>

                <div className="app-profile">
                    <div className="app-line">
                        <span className="app-welcome">BEM VINDO, DIEGO</span>
                        <span className="app-class">TURMA 2</span>
                    </div>
                    <div className="app-line app-line-level">
                        <span>NÍVEL 12</span>
                        <span>840 / 1000 XP</span>
                    </div>
                    <div
                        className="app-progress"
                        role="progressbar"
                        aria-label="Progresso de XP"
                        aria-valuemin="0"
                        aria-valuemax="1000"
                        aria-valuenow="840"
                    >
                        <i></i>
                    </div>
                </div>

                <div className="app-tabs" role="tablist" aria-label="Telas do app">
                    {TABS.map((tab, index) => (
                        <button
                            key={tab.id}
                            className={`app-tab${activeTab === tab.id ? " is-active" : ""}`}
                            id={`tab-${tab.id}`}
                            type="button"
                            role="tab"
                            aria-selected={activeTab === tab.id}
                            aria-controls={`panel-${tab.id}`}
                            onClick={() => onTabChange(tab.id)}
                            onKeyDown={(event) => handleTabKeyDown(event, index)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="app-body">
                    <div
                        className="app-panel"
                        id="panel-feed"
                        role="tabpanel"
                        aria-labelledby="tab-feed"
                        hidden={activeTab !== "feed"}
                    >
                        <div className="app-history">
                            <HistoryIcon />
                            VER HISTÓRICO DE XP
                            <ChevronRight className="app-chevron" />
                        </div>
                        <p className="app-section-title">Feed da academia</p>

                        <article className="app-post">
                            <div className="app-post-head">
                                <span className="app-avatar">JS</span>
                                <span className="app-post-who">
                                    <strong>JOÃO SILVA</strong>
                                    <small>HÁ 12 MIN</small>
                                </span>
                                <span className="app-post-xp">+50 XP</span>
                            </div>
                            <p className="app-post-text">
                                Bateu o XP da aula de hoje e subiu para o <strong>NÍVEL 12</strong>.
                                Oss!
                            </p>
                            <div className="app-post-foot" aria-hidden="true">
                                <span>♥ 8</span>
                                <span>🔥 5</span>
                                <span>💪 3</span>
                            </div>
                        </article>

                        <article className="app-post">
                            <div className="app-post-head">
                                <span className="app-avatar app-avatar-alt">MA</span>
                                <span className="app-post-who">
                                    <strong>MARIA ALVES</strong>
                                    <small>HÁ 1 H</small>
                                </span>
                                <span className="app-post-xp">+25 XP</span>
                            </div>
                            <p className="app-post-text">
                                Registrou uma atividade extra: <strong>TREINO DE SÁBADO</strong>.
                            </p>
                            <div className="app-post-foot" aria-hidden="true">
                                <span>♥ 5</span>
                                <span>🔥 2</span>
                            </div>
                        </article>

                        <article className="app-post">
                            <div className="app-post-head">
                                <span className="app-avatar">CM</span>
                                <span className="app-post-who">
                                    <strong>CARLOS MENEZES</strong>
                                    <small>HÁ 3 H</small>
                                </span>
                                <span className="app-post-xp">+30 XP</span>
                            </div>
                            <p className="app-post-text">
                                Completou <strong>10 AULAS</strong> no mês e segue firme na evolução.
                            </p>
                            <div className="app-post-foot" aria-hidden="true">
                                <span>♥ 12</span>
                                <span>🔥 9</span>
                                <span>💪 6</span>
                            </div>
                        </article>

                        <div className="app-summary">
                            <div>
                                <span>AULAS</span>
                                <strong>04</strong>
                            </div>
                            <div>
                                <span>XP</span>
                                <strong>200</strong>
                            </div>
                            <div>
                                <span>RANKING</span>
                                <strong>3º</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="app-panel"
                        id="panel-horarios"
                        role="tabpanel"
                        aria-labelledby="tab-horarios"
                        hidden={activeTab !== "horarios"}
                    >
                        <div className="app-history">
                            <HistoryIcon />
                            TOQUE NO LUTADOR PARA BATER XP
                        </div>
                        <p className="app-section-title">Horários</p>

                        {SCHEDULES.map((item) => (
                            <div className="app-schedule" key={`${item.dia}-${item.hora}`}>
                                <span className="app-day">
                                    {item.dia}
                                    <small>{item.hora}</small>
                                </span>
                                <span className="app-schedule-info">
                                    <strong>{item.turma}</strong>
                                    <small>{item.modalidade}</small>
                                </span>
                                <span className="app-fist" aria-label="Bater XP">
                                    <FistIcon />
                                </span>
                            </div>
                        ))}
                    </div>

                    <div
                        className="app-panel"
                        id="panel-ranking"
                        role="tabpanel"
                        aria-labelledby="tab-ranking"
                        hidden={activeTab !== "ranking"}
                    >
                        <p className="app-section-title">Ranking</p>
                        <div className="app-rank-card">
                            <span>NA SUA TURMA</span>
                            <strong>3º</strong>
                            <small>DE 24 ALUNOS • TURMA 2</small>
                        </div>
                        <div className="app-rank-card">
                            <span>GERAL NA ACADEMIA</span>
                            <strong>12º</strong>
                            <small>DE 86 ALUNOS</small>
                        </div>
                        <p className="app-tip">
                            GANHE XP NAS AULAS E ATIVIDADES EXTRAS PARA SUBIR NO RANKING.
                        </p>
                    </div>
                </div>

                <div className="app-fab" aria-hidden="true">
                    +
                </div>
            </div>
        </div>
    );
}
