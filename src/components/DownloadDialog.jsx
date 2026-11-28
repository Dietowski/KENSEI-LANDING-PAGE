import { useEffect, useRef } from "react";
import logo from "../assets/logo.svg";

export default function DownloadDialog({ open, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => onClose();

        dialog.addEventListener("close", handleClose);
        return () => dialog.removeEventListener("close", handleClose);
    }, [onClose]);

    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <dialog
            className="download-dialog"
            id="download-dialog"
            aria-labelledby="dialog-title"
            ref={dialogRef}
            onClick={handleBackdropClick}
        >
            <div className="dialog-inner">
                <button
                    className="dialog-close"
                    type="button"
                    aria-label="Fechar"
                    onClick={onClose}
                >
                    ×
                </button>
                <img className="dialog-mark" src={logo} alt="" width="48" height="48" />
                <p className="eyebrow eyebrow-center">Download</p>
                <h3 id="dialog-title">
                    AINDA NÃO.
                    <br />
                    <span>MAS QUASE.</span>
                </h3>
                <p>
                    O KENSEI está em fase final de desenvolvimento. Em breve o app estará
                    disponível na Google Play e na App Store.
                </p>
                <button className="btn btn-primary" type="button" onClick={onClose}>
                    Entendi
                </button>
            </div>
        </dialog>
    );
}
