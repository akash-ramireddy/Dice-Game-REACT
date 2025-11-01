import "bootstrap/dist/css/bootstrap.min.css";
import styles from './Number.module.css';

function Number({handleSelect,selectedNumber}){
    const arrNum = [1,2,3,4,5,6];
    
    return (
        <div className={styles.number_grid}>
        {
            arrNum.map((val,ind)=>{
                return <div onClick={()=>handleSelect(val)} className={ selectedNumber==val ? styles.number_box_selected : styles.number_box} key={ind}>{val}</div>;
            })
        }
        </div>
    );
}

export default Number;