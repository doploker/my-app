import { useState } from "react"
import style from './Button.module.css'

function MyButton(){
    let [a, setA] = useState(0)

    function add(){
        setA(a + 1)
    }

    return(
        <button className={style.knopka} onClick={add}>
            нажми <span className="knopka">{a}</span>
        </button>
    )
}

export default MyButton;