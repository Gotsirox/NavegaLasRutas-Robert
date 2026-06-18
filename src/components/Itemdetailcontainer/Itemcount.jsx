import {useState} from 'react'
function Itemcount({onAdd}) {
    const [count, setCount] = useState(1)
    function add() {
        setCount(count + 1)
    }
    function subtract() {
        if (count > 1) {
            setCount(count - 1)
        }
    }

    return (
        <div className="flex flex-row gap-3">
            <button className="btn btn-success text-2xl justify-content-end" onClick={onAdd}>Agregar</button>
            <div className="join w-full">
                <button className="btn join-item text-3xl border-2" onClick={subtract}>-</button>
                <div className="join-item btn text-3xl w-full">{count}</div>
                <button className="btn join-item text-2xl border-2" onClick={add}>+</button>
                
            </div>
            
        </div>
    )
}

export default Itemcount
