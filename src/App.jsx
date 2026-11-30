import { useState } from 'react'
import './App.css'
import { startingBag, randomToken, startingPlayer
} from './gameLogic'
import mainTrack from './data/mainTrack.json'

const gamePhases = ["Brewing", "Die Roll", "Green Resolution", "Purple Resolution", "Black resolution", "Rubies", "Victory Points", "Shop", "Ruby Shop", "Rat Tails"]

function App() {
  //STATES.........................................
  const [bag, setBag] = useState([...startingBag])
  const [cauldron, setCauldron] = useState([])
  const [stopDrawing, setStopDrawing] = useState(false)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [player, setPlayer] = useState({...startingPlayer})
  

  //VARIABLES.......................................

  //variable to hold last chip drawn from cauldron
  const lastChip = cauldron.at(-1)

  //variable for white token value count
  const totalWhites = cauldron.reduce((total, token) => total + (token.colour === "white" ? token.value : 0), 0)
  //variable to track explosion
  const exploded = totalWhites > 7

  //variable for last playable space
  const lastSpace = mainTrack.length - 2

  //compute last chip's start and ensure it doesn't go past lastSpace and also take lastTokenPosition and use it as scoring space after last placed token position
  const rawPosition = cauldron.reduce((total, token) => total +  token.value, player.droplet)
  const lastTokenPosition = Math.min(rawPosition, lastSpace)
  const scoringIndex = lastTokenPosition + 1
  const isOnLastSpace = lastTokenPosition === lastSpace

  //variable to access mainTrack
  const scoringSpace = mainTrack[scoringIndex]

  //variable for long disable button condition
  const brewOver = stopDrawing || exploded || bag.length === 0 || isOnLastSpace


  //HANDLERS.........................................
  const getRubies = () => {
    if (scoringSpace.ruby) {setPlayer({...player, rubies: player.rubies + 1})}
  }

  const getMoney = () => setPlayer({...player, money: scoringSpace.money})

  //deconstruct chip and the new bag with the chip taken out, set the player bag and the last chip drawn
  const handleDraw = () => {
    //don't draw from an empty bag
    if (brewOver) return

    //destructuring randomToken
    const {chip, newBag} = randomToken(bag)

    setBag(newBag)
    setCauldron([...cauldron, chip])
  }

  //stop player from drawing from bag
  const handleStopDrawing = () => setStopDrawing(true)

  //adds total vp for player
  const handleTotalVP = () => setPlayer({...player, vp: player.vp + scoringSpace.vp})

  //object to hold each phase's functions
  const phaseObject = {
    "Rubies": getRubies,
    "Victory Points": handleTotalVP,
    "Shop": getMoney,
    "Ruby Shop": () => setPlayer({...player, money: 0})
  }

  //progress through phases and call functions as needed
  const handlePhaseIndex = () => {

    const nextPhase = Math.min(phaseIndex + 1, gamePhases.length - 1)
    setPhaseIndex(nextPhase)
// const gamePhases = ["Brewing", "Die Roll", "Green Resolution", "Purple Resolution", "Black resolution", "Rubies", "Victory Points", "Shop", "Ruby Shop", "Rat Tails"]

    phaseObject[gamePhases[nextPhase]]?.()
    // if (gamePhases[nextPhase] === "Rubies") {
    //   getRubies()
    // } else if (gamePhases[nextPhase] === "Victory Points") {
    //   handleTotalVP()
    // } else if (gamePhases[nextPhase] === "Shop") {
    //   getMoney()
    // } else if (gamePhases[nextPhase] === "Ruby Shop") {
    //   setPlayer({...player, money: 0})
    // }
  }


  
  return (
    <>
      <h1>Quacks</h1>

      <h2>Current Phase: {gamePhases[phaseIndex]}</h2>
      {brewOver && <button onClick={handlePhaseIndex}>Next Phase</button>}

      <h3>Player Resources</h3>
      <p>Victory Points: {player.vp}</p>
      <p>Money: {player.money}</p>
      <p>Rubies: {player.rubies}</p>
      <p>{player.flask ? "Flask is full" : "Flask is empty"}</p>

      <p>Chips in bag: {bag.length}</p>
      <button onClick={handleDraw} disabled={brewOver}>Draw</button>
      <button onClick={handleStopDrawing} disabled={brewOver}>Stop</button>
      {lastChip && <p>Drawn Chip: {lastChip.colour}, {lastChip.value}</p>}

      <p>Chips in cauldron: {cauldron.length}</p>

      <p>Boomberry Sum: {totalWhites}</p>
      {exploded && <p>Your cauldron exploded!</p>}
      
      <p>Chip Position: {lastTokenPosition}</p>
      { brewOver && 
        <>
          <p>Money Scored: {scoringSpace.money}</p>
          <p>VP Scored: {scoringSpace.vp}</p>
          <p>Rubies Scored: {scoringSpace.ruby ? "Yes" : "No"}</p>
        </>
      }
      <ul>
        {cauldron.map((token, i) => (
          <li key={i}>{token.colour}, {token.value}</li>
        ))}
      </ul>
    </>
  )
}

export default App
