import Player from './player'
import Counter from './counter';
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked')
  }
  const handle3=()=>{
    alert('Clicked');
  }
  const handleAdd5=(num)=>{
    const newNumber=num+5;
    alert(newNumber);

  }
return (
  <>
  <div>
        <h1>Get started</h1>

        <Counter></Counter>
        <Player></Player>

        <button onClick={handleClick}>Click Me</button>
        <button onClick={handle3}>Click 2</button>
        <button onClick={()=>{alert('clicked 3')}}>Click 3</button>
        <button onClick={()=>handleAdd5(10)}>Click add 5</button>
  </div>
        
  </>
  )
}

export default App
