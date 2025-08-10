import { useEffect, useState } from 'react'
import '../index.css';
import { FaPencilAlt } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa';
export default function Players({ playerName, symbol, active, getWinnerSymbol }: any) {
    const [currPlayer, setName] = useState(playerName);
    const [isEdit, setEdit] = useState(false);
    useEffect(() => {
        if (getWinnerSymbol === symbol) {
            alert(currPlayer + " won the match!!!")
        }
    }, [getWinnerSymbol, currPlayer, symbol])
    function handleClick() {
        if (!isEdit) {
            setEdit(true)
        } else {
            setEdit(false)
        }
    }

    function handleChange(e: any) {
        setName(e.target.value);
    }
    return (<>
        <div className={active ? 'active names' : 'names'}>
            <strong className='symbols'>{symbol}</strong>
            {!isEdit && <span className='names-text'>{currPlayer} </span>}
            {isEdit && <input type="text" className='name-input' value={currPlayer} onChange={handleChange} />}
            <span className='icons' onClick={handleClick}>{isEdit ? <FaCheck /> : <FaPencilAlt />}</span>
        </div >
    </>)
}