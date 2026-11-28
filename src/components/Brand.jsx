import logo from "../assets/logo.svg";

export default function Brand({ onClick }) {
    return (
        <a className="brand" href="#topo" onClick={onClick}>
            <img className="brand-mark" src={logo} alt="" width="34" height="34" />
            <span className="brand-word">KENSEI</span>
            <span className="brand-tag">APP</span>
        </a>
    );
}
