import './App.css';
import StartGame from './components/StartGame';
import GamePlay from './components/GamePlay';
import { useState } from 'react';

function App() {
  let [isGameStarted, setIsGameStarted] = useState(false);
  function toggleGameStart(){
    setIsGameStarted((prev)=>!prev);
  }
  return (
    <div>
      { isGameStarted?<GamePlay/>:<StartGame toggle={toggleGameStart}/> }
    </div>
  );
}

export default App;
