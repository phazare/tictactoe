import { useState } from 'react';
import './App.css';
import Board from './components/Board'
import Players from './components/Players';

function App() {
  const [activeSymbol, setActiveSymbol] = useState('X');
  const [winnerSymbol, setWinnersymbol] = useState('');
  function handleChildData(data: any) {
    setActiveSymbol(data)
  };
  function winnerFound(data: any) {
    setWinnersymbol(data);
    setActiveSymbol('X');
  }
  return (
    <>
      <div className="background-blur" />
      <h1 className='m-0'>TIC TAC TOE</h1>
      <ol className='name-container'>
        <Players active={activeSymbol === 'X' ? true : false} playerName='Palak' symbol='X' getWinnerSymbol={winnerSymbol}></Players>
        <Players active={activeSymbol === 'O' ? true : false} playerName='Shweta' symbol='O' getWinnerSymbol={winnerSymbol}></Players>
      </ol>
      <Board sendDataToParent={handleChildData} announceWinner={winnerFound} ></Board>
    </>
  )
}

export default App
