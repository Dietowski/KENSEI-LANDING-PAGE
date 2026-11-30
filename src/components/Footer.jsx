import Brand from "./Brand";

const FOOTER_LINKS = [
    { href: "#proposta", label: "A proposta" },
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#recursos", label: "Recursos" },
    { href: "#faixas", label: "Faixas" },
    { href: "#academias", label: "Para academias" },
    { href: "#faq", label: "FAQ" },
];

export default function Footer({ onDownload }) {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <Brand />
                    <p>
                        Evolução que se mede.
                        <br />
                        Um produto DIETOWSKI.
                    </p>
                </div>

                <nav className="footer-nav" aria-label="Links do rodapé">
                    {FOOTER_LINKS.map((link) => (
                        <a key={link.href} href={link.href}>
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="footer-cta">
                    <span>Download em breve</span>
                    <button
                        className="btn btn-primary btn-small js-download"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={onDownload}
                    >
                        Baixar app
                    </button>
                </div>
            </div>

            <div className="container footer-bottom">
                <span>
                    © <span id="year">{year}</span> KENSEI. Todos os direitos reservados.
                </span>
                <span>Feito para academias de artes marciais.</span>
            </div>
        </footer>
    );
}
