import 'bootstrap/dist/css/bootstrap.min.css';
import styles from "./StartGame.module.css";
function StartGame({toggle}){
    return(
        <div className={`container mt-5 ${styles.cont}`}>
            <img src="/images/dices.png"/>
            <div>
                <h1>DICE GAME</h1>
                <button className={`btn btn-dark ${styles.start_btn}`} onClick={toggle}>Play Now</button>
            </div>
        </div>
    );
}

export default StartGame;