import { Component } from "react";
import style from "./Button.module.css";

class Button extends Component {
    render() {
        const {onClick} = this.props
        return(
            <button type="button" className={style.button} onClick={onClick}>Завантажити Ще</button>
        )
    }
}

export default Button