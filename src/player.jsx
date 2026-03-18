import { useState } from "react"

export default function Player(){

      const[score,setScore]=useState(0)
      const[six,setSix]=useState(0);

      const handleSingles=()=>{
         const newScore=score+1;
         setScore(newScore);

      }
      const handleFour=()=>{
         const newScore=score+4;
         setScore(newScore);

      }
      const handleSix=()=>{
           const newScore=score+6;
           setScore(newScore);
           const newsixes=six+1;
           setSix(newsixes);
         

      }

    const playerStyle={
        border:'2px solid gold'
    }
    return(
       <div style={playerStyle}>
            <h3>Player:Batsman</h3>
            {
                score>=50 && <p>Congratulations...You score 50</p>
            }
            {
                score>=100 && <p>Congratulations...You score 100</p>
            }
            <p>six:{six}</p>
            <h2>Score:{score}</h2>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}