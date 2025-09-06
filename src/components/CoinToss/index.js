// Write your code here
import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    image: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
    Total: 0,
    Heads: 0,
    Tails: 0,
  }

  changeToss = () => {
    const tossResult = Math.floor(Math.random() * 2)
    const header = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
    const tail = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
    this.setState(prevState => ({
      image: tossResult === 0 ? header : tail,
      Total: prevState.Total + 1,
      Heads: tossResult === 0 ? prevState.Heads + 1 : prevState.Heads,
      Tails: tossResult !== 0 ? prevState.Tails + 1 : prevState.Tails,
    }))
  }

  render() {
    const {image, Total, Heads, Tails} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>

          <img src={image} className="image" alt="toss result" />

          <button type="button" className="button" onClick={this.changeToss}>
            Toss Coin
          </button>

          <div className="count-container">
            <p className="count">Total: {Total}</p>
            <p className="count">Heads: {Heads}</p>
            <p className="count">Tails: {Tails}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
