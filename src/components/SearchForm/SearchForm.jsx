import { Component } from "react";
import style from "./SearchFrom.module.css";

class SearchForm extends Component {

    state = {
        quary: ""
    }

    handleChange = (e) => {
        this.setState({quary: e.target.value})
    }

    handleSubmit = (e) => {
        e.preventDefault()
        if(!this.state.quary) {
            return
        }
        this.props.onSubmit(this.state.quary)
    }

    render() {
        const {quary} = this.state
        
        return(
 <form className={style.header} onSubmit={this.handleSubmit}>
  <div className={style.form}>
    <input
      className={style.input}
      type="text"
      value={quary}
      onChange={this.handleChange}
      placeholder="Search images and photos"
    />
    <button className={style.button}>Search</button>
  </div>
</form>
        )
    }
}

export default SearchForm