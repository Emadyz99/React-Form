
import React, { Component } from 'react';
import './Temp.css'

export default class Temp extends Component {
 
  constructor(props){
    super(props)
    this.state={
      temp:10,
      tempClass:'cold'
    }
    this.addTemp=this.addTemp.bind(this)
    this.minusTemp=this.minusTemp.bind(this)
  }
 
 addTemp(){
      this.setState(prevState =>{
        return {temp:prevState.temp+1}
      })
    if (this.state.temp > 15)
    {
      this.setState({tempClass : 'hot'})
    }

 }
 minusTemp(){
      this.setState(prevState =>{
    return {temp:prevState.temp-1}
  })
    if (this.state.temp < 15)
    {
      this.setState({tempClass : 'cold'})
    }
 }
 
  render() {
    return (
      <div>
        <div className='temp-box'>.
            <div className={`temp-number ${this.state.tempClass}`}>
              <h2> {this.state.temp} C</h2>
            </div>
            <div className='btn-container'>
              <button onClick={this.addTemp}>+</button>
              <button onClick={this.minusTemp}>-</button>
            </div>
        </div>

      </div>
    )
  }
}
