import './App.css'
import Lottery from './Lottery'
import { sum } from './repo';

function App() {
  let winBySum = (ticket,winSum) =>{
      return sum(ticket) === winSum;
  }
  let winByIdentical = (ticket) =>{
      return ticket.every((ele) => (ele === ticket[0]));
  }
  return (
    <>
      <Lottery n={3} winingMethod={winBySum} />
      <Lottery n={3} winingMethod={winByIdentical} />
    </>
  )
}

export default App
