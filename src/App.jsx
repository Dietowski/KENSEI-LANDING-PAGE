import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Proposta from "./components/Proposta";
import ComoFunciona from "./components/ComoFunciona";
import Recursos from "./components/Recursos";
import Faixas from "./components/Faixas";
import Academias from "./components/Academias";
import Faq from "./components/Faq";
import Download from "./components/Download";
import Footer from "./components/Footer";
import DownloadDialog from "./components/DownloadDialog";

export default function App() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [appTab, setAppTab] = useState("feed");
    const [modality, setModality] = useState("JIU-JITSU");

    useEffect(() => {
        const updateScroll = () => setScrolled(window.scrollY > 12);

        updateScroll();
        window.addEventListener("scroll", updateScroll, { passive: true });

        return () => window.removeEventListener("scroll", updateScroll);
    }, []);

    useEffect(() => {
        document.body.classList.toggle("menu-open", menuOpen);
        return () => document.body.classList.remove("menu-open");
    }, [menuOpen]);

    useEffect(() => {
        document.body.classList.toggle("dialog-open", dialogOpen);
        return () => document.body.classList.remove("dialog-open");
    }, [dialogOpen]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        const handleResize = () => {
            if (window.innerWidth > 900) setMenuOpen(false);
        };

        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        const hash = window.location.hash;
        if (!hash) return;

        const target = document.getElementById(hash.slice(1));
        if (!target) return;

        const frame = requestAnimationFrame(() => target.scrollIntoView());
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll(".reveal"));
        if (elements.length === 0) return;

        if (!("IntersectionObserver" in window)) {
            elements.forEach((element) => element.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    const openDialog = useCallback(() => {
        setMenuOpen(false);
        setDialogOpen(true);
    }, []);

    const closeDialog = useCallback(() => {
        setDialogOpen(false);
    }, []);

    const closeMenu = useCallback(() => setMenuOpen(false), []);

    return (
        <>
            <a className="skip-link" href="#conteudo">
                Pular para o conteúdo
            </a>

            <Header
                isOpen={menuOpen}
                scrolled={scrolled}
                onToggle={() => setMenuOpen((current) => !current)}
                onClose={closeMenu}
                onDownload={openDialog}
            />

            <main id="conteudo">
                <Hero onDownload={openDialog} appTab={appTab} onAppTabChange={setAppTab} />
                <Ticker />
                <Proposta />
                <ComoFunciona />
                <Recursos />
                <Faixas activeModality={modality} onModalityChange={setModality} />
                <Academias onDownload={openDialog} />
                <Faq />
                <Download onDownload={openDialog} />
            </main>

            <Footer onDownload={openDialog} />

            <DownloadDialog open={dialogOpen} onClose={closeDialog} />
        </>
    );
}
