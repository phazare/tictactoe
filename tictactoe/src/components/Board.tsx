import { useState } from 'react';
import '../index.css'
import { WINNING_COMBINATION } from '../assets/winningMatrix';
export default function Board({ sendDataToParent, announceWinner }: any) {
    type Box = string | null;
    const [activePlayer, setActivePlayer] = useState('X');
    const [btnDisable, setBtnDisable] = useState(false)
    const [boxValues, setBoxValues] = useState<Box[][]>([
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ])
    function addSymbol(row: number, col: number) {
        if (boxValues[row][col] !== null) return
        const nextPlayer = activePlayer === 'X' ? 'O' : 'X'
        const updatedBoard = boxValues.map(p => [...p]);
        updatedBoard[row][col] = activePlayer;
        setBoxValues(updatedBoard)
        setActivePlayer(nextPlayer)
        sendDataToParent(nextPlayer);
        for (const combination of WINNING_COMBINATION) {
            const firstSquare = updatedBoard[combination[0].row][combination[0].col]
            const secondSquare = updatedBoard[combination[1].row][combination[1].col]
            const thirdSquare = updatedBoard[combination[2].row][combination[2].col]
            if (firstSquare && firstSquare === secondSquare && firstSquare === thirdSquare) {
                announceWinner(activePlayer)
                setBtnDisable(true)
                break;
            }
        }

    }
    function resetGame() {
        const updatedBoard = boxValues.map(p => p.map(() => null));
        setBoxValues(updatedBoard)
        setBtnDisable(false);
        setActivePlayer("X")

    }
    return (<>
        <ol className='board'>
            {boxValues.map((val, index) =>
                <li key={index}>
                    <ol className='innerOl'>
                        {val.map((playerSymbol: any, i: number) =>
                            <li key={i}>
                                <button className='box' onClick={() => addSymbol(index, i)} disabled={btnDisable}> {playerSymbol}</button>
                            </li>
                        )}
                    </ol>
                </li>
            )}
            {btnDisable && <button className='reset-btn' onClick={resetGame}>Reset</button>}
        </ol>

    </>)
}