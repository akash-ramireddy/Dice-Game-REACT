import styles from "./Button.module.css"
function Button({text, isOutline, onClick}) {
    return (
        <button className={`${isOutline ? "btn btn-outline-dark" : "btn btn-dark" } ${styles.button}`} onClick={onClick}>{text}</button>
    )
}

export default Button;