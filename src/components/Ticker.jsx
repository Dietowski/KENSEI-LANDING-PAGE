import { Fragment } from "react";

const MODALIDADES = [
    "MUAY THAI",
    "BOXE",
    "MMA",
    "JIU-JITSU",
    "KICKBOXING",
    "KARATÊ",
    "JUDÔ",
    "CAPOEIRA",
    "TAEKWONDO",
    "WRESTLING",
];

function TickerRow({ hidden }) {
    return (
        <span aria-hidden={hidden ? "true" : undefined}>
            {MODALIDADES.map((modalidade) => (
                <Fragment key={modalidade}>
                    {modalidade} <i>•</i>{" "}
                </Fragment>
            ))}
        </span>
    );
}

export default function Ticker() {
    return (
        <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
                <TickerRow />
                <TickerRow hidden />
            </div>
        </div>
    );
}
