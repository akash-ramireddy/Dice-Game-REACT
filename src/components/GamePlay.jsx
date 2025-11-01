import styles from "./GamePlay.module.css";
import { useState } from "react";
import Number from "./Number";
import Dice from "./Dice";
function GamePlay(){
    let [score, setScore] = useState(0);
    let [selectedNumber, setSelectedNumber] = useState();
    function handleSelect(val){
        setSelectedNumber(parseInt(val));
    }
    function calcScore(score){
        setScore((prevScore)=>prevScore+score);
    }
    function resetScore(){
        setScore(0);
    }
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.score}>
                    <h1>{score}</h1>
                    <p>Total Score</p>
                </div>
                <div className={styles.select}>
                    <div>
                        <Number handleSelect={handleSelect} selectedNumber={selectedNumber}/>
                    </div>
                    <p>Select Number</p>
                </div>
            </div>
            <div className={styles.dice}>
                <Dice calcScore={calcScore} resetScore={resetScore} onClick={resetScore} selectedNumber={selectedNumber}/>
            </div>
        </div>
    );
}

export default GamePlay;