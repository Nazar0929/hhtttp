import { Component } from "react";
import style from "./Modal.module.css"


class Modal extends Component {

    componentDidMount() {
    window.addEventListener("keydown", this.handleKeyDown);
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleKeyDown);
  }
  handleKeyDown = (e) => {
    if (e.code === "Escape") {
      this.props.onClose();
    }
  };


    render() {
        return(
            <div className={style.backdrop}   onClick={this.props.onClose}>
                <div className={style.modal}   onClick={(e) => e.stopPropagation()}>
                    <img src={this.props.image} alt="" />
                </div>
            </div>
        )
    }
}

export default Modal