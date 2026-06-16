// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  constructor(props) {
    super(props)
    this.state = {mins: 25, secs: 0, limit: 25, isPause: true}
  }

  tick = () => {
    const {mins, secs} = this.state

    if (mins === 0 && secs === 0) {
      clearInterval(this.timerId)
      return
    }

    if (secs === 0) {
      this.setState(prev => ({mins: prev.mins - 1, secs: 59}))
    } else {
      this.setState(prev => ({secs: prev.secs - 1}))
    }
  }

  decrementLimit = () => {
    const {limit, isPause} = this.state
    if (limit > 1 && isPause) {
      this.setState(prev => ({
        mins: prev.limit - 1,
        secs: 0,
        limit: prev.limit - 1,
      }))
    }
  }

  incrementLimit = () => {
    const {isPause} = this.state
    if (isPause) {
      this.setState(prev => ({
        mins: prev.limit + 1,
        secs: 0,
        limit: prev.limit + 1,
      }))
    }
  }

  onToggle = () => {
    const {isPause} = this.state

    if (isPause) {
      this.timerId = setInterval(this.tick, 1000)
    } else {
      clearInterval(this.timerId)
    }

    this.setState(prev => ({isPause: !prev.isPause}))
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({mins: 25, secs: 0, limit: 25, isPause: true})
  }

  render() {
    const {mins, secs, limit, isPause} = this.state
    let funcImgUrl =
      'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
    let funcName = 'Pause'
    let statusName = 'Running'
    let altName= "pause icon"
    let sec = secs.toString()
    let min = mins.toString()
    if (secs < 10) {
      sec = '0' + sec
    }
    if (mins < 10) {
      min = '0' + min
    }

    if (isPause) {
      funcImgUrl = 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
      funcName = 'Start'
      statusName = 'Paused'
      altName = 'play icon'
    }

    return (
      <div className="App-container">
        <div className="container">
          <h1 className="heading">Digital Timer</h1>
          <div className="timer-function-container">
            <div className="timer-container">
              <div className="timer">
                <h1 className="timer-count">
                  {min}:{sec}
                </h1>
                <p className="status">{statusName}</p>
              </div>
            </div>
            <div className="controller">
              <div className="functions">
                <button
                  type="button"
                  className="func-btn"
                  onClick={this.onToggle}
                >
                  <img src={funcImgUrl} alt={altName} className="func-img" />
                  <p className="func-name">{funcName}</p>
                </button>

                <button
                  type="button"
                  className="func-btn"
                  onClick={this.onReset}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                    className="func-img"
                  /><p className="func-name">Reset</p>
                </button>
                
              </div>
              <p className="timer-limit-heading">Set Timer limit</p>
              <div className="set-limit-container">
                <button
                  className="increment-btn limit-btn"
                  type="button"
                  onClick={this.decrementLimit}
                >
                  -
                </button>
                <p className="limit">{limit}</p>
                <button
                  className="increment-btn limit-btn"
                  type="button"
                  onClick={this.incrementLimit}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default DigitalTimer
