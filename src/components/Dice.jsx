import { useState } from "react";
import styles from "./Dice.module.css";
import Button from "./Button";
import Rules from "./Rules";
function Dice({calcScore,selectedNumber,resetScore}){
    let dices=["./images/dice_1.png","./images/dice_2.png","./images/dice_3.png","./images/dice_4.png","./images/dice_5.png","./images/dice_6.png"];
    let [rolledVal,setRolledVal]=useState("./images/dice_1.png");
    let [showRules, setShowRules]=useState(false);
    let [isSelected, setIsSelected]=useState(false);
    function rollDice(){
        if(!selectedNumber){
            setIsSelected(false);
            return;
        }
        setIsSelected(true);
        let randInd=Math.floor(Math.random()*6);
        setRolledVal(dices[randInd]);
        if(randInd+1==selectedNumber){
            calcScore(selectedNumber);
        }
        else{
            calcScore(-2);
        }
    }
    return (
        <div className={styles.dice}>
            {isSelected?null:<p>Please select a number.</p>}
            <img src={rolledVal} alt={rolledVal} onClick={rollDice}/>
            <p>Click on Dice to roll</p>
            <Button text="Reset Score" isOutline={true} onClick={resetScore}/>
            <Button text="Show Rules" onClick={()=>setShowRules(true)}/>
            {showRules?<Rules/>:null}
        </div>
    )
}

export default Dice;