import { CORES_FAIXA, FAIXAS_POR_MODALIDADE, MODALIDADES_FAIXA } from "../data/faixas";

export default function Faixas({ activeModality, onModalityChange }) {
    const faixas = FAIXAS_POR_MODALIDADE[activeModality] ?? [];

    return (
        <section className="section faixas" id="faixas" aria-labelledby="faixas-title">
            <div className="container">
                <div className="belt-lab">
                    <div className="belt-lab-copy">
                        <p className="eyebrow">
                            <span className="eyebrow-line"></span>Progressão
                        </p>
                        <h2 id="faixas-title">
                            DO BRANCO AO PRETO.
                            <br />
                            <span>E ALÉM.</span>
                        </h2>
                        <p className="section-lead">
                            Cada modalidade tem sua própria jornada. O professor escolhe as faixas,
                            as cores e quanto XP vale cada aula.
                        </p>

                        <div
                            className="belt-tabs"
                            role="group"
                            aria-label="Escolha uma modalidade"
                        >
                            {MODALIDADES_FAIXA.map((modalidade) => (
                                <button
                                    key={modalidade.chave}
                                    className={`belt-tab${
                                        activeModality === modalidade.chave ? " is-active" : ""
                                    }`}
                                    type="button"
                                    aria-pressed={activeModality === modalidade.chave}
                                    data-modality={modalidade.chave}
                                    onClick={() => onModalityChange(modalidade.chave)}
                                >
                                    {modalidade.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="belt-stage">
                        <div className="belt-stage-head">
                            <span>JORNADA PADRÃO</span>
                            <strong id="belt-modality">{activeModality}</strong>
                        </div>
                        <div className="belt-track" id="belt-track" aria-live="polite">
                            {faixas.map((nome, index) => {
                                const config = CORES_FAIXA[nome] ?? CORES_FAIXA.BRANCA;

                                return (
                                    <div
                                        key={nome}
                                        className={`belt${nome === "PRETA" ? " belt-dark" : ""}`}
                                        style={{
                                            "--belt": config.cor,
                                            "--belt-text": config.texto,
                                        }}
                                    >
                                        <span className="belt-level">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="belt-name">{nome}</span>
                                        <span className="belt-shine"></span>
                                    </div>
                                );
                            })}
                        </div>
                        <p className="belt-note" id="belt-note">
                            {faixas.length} níveis padrão. Personalizáveis pelo professor.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
