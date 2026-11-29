import { AppStoreIcon, ArrowRight, GooglePlayIcon } from "./icons";
import PhoneMockup from "./PhoneMockup";

export default function Hero({ onDownload, appTab, onAppTabChange }) {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero-bg" aria-hidden="true"></div>
            <div className="container hero-grid">
                <div className="hero-copy">
                    <p className="eyebrow">
                        <span className="eyebrow-line"></span>Kensei App · Plataforma para academias de artes
                        marciais
                    </p>
                    <h1 className="hero-title" id="hero-title">
                        TREINE.
                        <br />
                        REGISTRE.
                        <br />
                        <span>EVOLUA.</span>
                    </h1>
                    <p className="hero-sub">
                        O KENSEI conecta professores e alunos dentro e fora do tatame. Turmas,
                        horários, XP, faixas e ranking — a evolução da sua academia em um só app.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="btn btn-primary js-download"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={onDownload}
                        >
                            Baixar o app
                            <span className="btn-tag">em breve</span>
                            <ArrowRight />
                        </button>
                        <a className="btn btn-ghost" href="#como-funciona">
                            Como funciona
                        </a>
                    </div>

                    <div className="store-row">
                        <button
                            className="store-btn js-download"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={onDownload}
                        >
                            <GooglePlayIcon />
                            <span>
                                <small>Em breve na</small>
                                <strong>Google Play</strong>
                            </span>
                        </button>
                        <button
                            className="store-btn js-download"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={onDownload}
                        >
                            <AppStoreIcon />
                            <span>
                                <small>Em breve na</small>
                                <strong>App Store</strong>
                            </span>
                        </button>
                    </div>

                    <ul className="hero-stats">
                        <li>
                            <strong>10</strong>
                            <span>modalidades</span>
                        </li>
                        <li>
                            <strong>+XP</strong>
                            <span>por treino</span>
                        </li>
                        <li>
                            <strong>1</strong>
                            <span>app para tudo</span>
                        </li>
                    </ul>
                </div>

                <div className="hero-visual">
                    <div className="phone-glow" aria-hidden="true"></div>
                    <PhoneMockup activeTab={appTab} onTabChange={onAppTabChange} />

                    <div className="float-card float-xp" aria-hidden="true">
                        <strong>+50</strong>
                        <span>XP POR AULA</span>
                    </div>
                    <div className="float-card float-level" aria-hidden="true">
                        <span>NÍVEL</span>
                        <strong>12</strong>
                        <small>840 / 1000</small>
                    </div>
                    <div className="float-card float-rank" aria-hidden="true">
                        <strong>3º</strong>
                        <span>NA SUA TURMA</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
