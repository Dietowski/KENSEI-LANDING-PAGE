import logo from "../assets/logo.svg";
import { ArrowRight } from "./icons";

export default function Download({ onDownload }) {
    return (
        <section className="section download" id="download" aria-labelledby="download-title">
            <div className="container">
                <div className="download-panel">
                    <div className="download-glow" aria-hidden="true"></div>
                    <img className="download-mark" src={logo} alt="" width="58" height="58" />
                    <p className="eyebrow eyebrow-center">Lançamento em breve</p>
                    <h2 id="download-title">
                        PRONTO PARA
                        <br />
                        <span>EVOLUIR?</span>
                    </h2>
                    <p>
                        O KENSEI está sendo construído para academias que levam a evolução a
                        sério. O download será liberado para Android e iOS.
                    </p>
                    <button
                        className="btn btn-primary btn-large js-download"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={onDownload}
                    >
                        Baixar o app
                        <span className="btn-tag">em breve</span>
                        <ArrowRight />
                    </button>
                    <div className="download-stores">
                        <span>Google Play</span>
                        <i>•</i>
                        <span>App Store</span>
                        <i>•</i>
                        <span>Download em breve</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
