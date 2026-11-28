import Brand from "./Brand";

const NAV_ITEMS = [
    { href: "#proposta", label: "A proposta" },
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#recursos", label: "Recursos" },
    { href: "#academias", label: "Para academias" },
    { href: "#faq", label: "FAQ" },
];

export default function Header({ isOpen, scrolled, onToggle, onClose, onDownload }) {
    const className = [
        "site-header",
        scrolled ? "is-scrolled" : "",
        isOpen ? "is-open" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <header className={className} id="topo">
            <div className="container nav">
                <Brand onClick={onClose} />

                <nav className="nav-links" id="menu-principal" aria-label="Navegação principal">
                    {NAV_ITEMS.map((item) => (
                        <a key={item.href} href={item.href} onClick={onClose}>
                            {item.label}
                        </a>
                    ))}
                    <button
                        className="btn btn-primary btn-small js-download"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={onDownload}
                    >
                        Baixar app
                        <span className="btn-tag">em breve</span>
                    </button>
                    <span className="nav-menu-note">KENSEI · Evolução que se mede</span>
                </nav>

                <button
                    className="nav-toggle"
                    type="button"
                    aria-controls="menu-principal"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                    onClick={onToggle}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
}
