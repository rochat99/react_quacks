import { useState } from 'react'
import './App.css'

//JS
import { startingBag, randomToken, startingPlayer, stock
} from './gameLogic'

//DATA
import mainTrack from './data/mainTrack.json'
import ingredients from './data/ingredients.json'

//COMPONENTS
import PlayerStats from './components/PlayerStats'
import Bag from './components/Bag'
import Cauldron from './components/Cauldron'
import Shop from './components/Shop'
import ExplodedModal from './components/ExplodedModal'

const gamePhases = ["Brewing", "Die Roll", "Green Resolution", "Purple Resolution", "Black resolution", "Rubies", "Victory Points", "Shop", "Ruby Shop", "Rat Tails"]

function App() {
  //STATES.........................................
  const [bag, setBag] = useState([...startingBag])
  const [cauldron, setCauldron] = useState([])
  const [stopDrawing, setStopDrawing] = useState(false)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [player, setPlayer] = useState({...startingPlayer})
  const [supply, setSupply] = useState({...stock})
  const [dieResult, setDieResult] = useState(null)
  

  //VARIABLES.......................................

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

  const currentPhase = gamePhases[phaseIndex]

  const dieFaces = [
    {"label": "1 VP", "reward": () => handleTotalVP(1)},
    {"label": "1 VP", "reward": () => handleTotalVP(1)},
    {"label": "2 VP", "reward": () => handleTotalVP(2)},
    {"label": "1 Ruby", "reward": () => getRubies(true)},
    {"label": "1 Pumpkin", "reward": () => addChipToBag([{"colour": "orange", "value": 1}])},
    {"label": "Droplet Forward", "reward": () => setPlayer({...player, "droplet": player.droplet + 1})}
  ]


  //HANDLERS.........................................
  const getRubies = (check) => {
    if (check) {setPlayer({...player, rubies: player.rubies + 1})}
  }

  const getMoney = () => setPlayer({...player, money: scoringSpace.money})

  const roundReset = () => {
    setStopDrawing(false)
    setBag([...bag, ...cauldron])
    setCauldron([])
  }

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
  const handleTotalVP = (score) => setPlayer({...player, vp: player.vp + score})

  //progress through phases and call functions as needed
  const handlePhaseIndex = (override = null) => {
    
    let nextPhase = Math.min(phaseIndex + 1, gamePhases.length - 1)
    
    if (currentPhase === "Victory Points" && exploded) {
      nextPhase = gamePhases.indexOf("Ruby Shop")
    } else if (override === "Shop") {
      nextPhase = gamePhases.indexOf("Shop")
    } else if (currentPhase === "Rat Tails") { 
      nextPhase = 0
    }
    setPhaseIndex(nextPhase)

    //check phase object to run functions depending on what phase it is and don't run anything if th key doesn't exist (?.())
    phaseObject[gamePhases[nextPhase]]?.()
  }

  const addChipToBag = (chip) => {
    let supplyChange = {}

    for (let i = 0; i < chip.length; i++) {
      const chipColour = chip[i].colour
      const chipValue = chip[i].value
      const cartItem = {[chipColour]: {...supply[chipColour], [chipValue]: supply[chipColour][chipValue] -1}}
      supplyChange = {...supplyChange, ...cartItem}
    }

    setBag([...bag, ...chip])

    setSupply({...supply, ...supplyChange})
  }

  const handleShop = (cart) => {
    
    addChipToBag(cart)
    handlePhaseIndex()
  }

  const handleRoll = () => {
    const index = Math.floor(Math.random()*dieFaces.length)
    setDieResult(dieFaces[index].label)
    dieFaces[index].reward()
  }


  //object to hold each phase's functions
  const phaseObject = {
    "Brewing": () => roundReset(),
    "Rubies": () => getRubies(scoringSpace.ruby),
    "Victory Points": () => handleTotalVP(scoringSpace.vp),
    "Shop": () => getMoney(),
    "Ruby Shop": () => setPlayer({...player, money: 0})
  }

  
  return (
    <>

      <h1>Quacks</h1>

      <h2>Current Phase: {currentPhase}</h2>
      {brewOver && !(exploded && currentPhase === "Rubies") && <button onClick={() => handlePhaseIndex()}>Next Phase</button>}

      <PlayerStats player={player}/>

      {currentPhase === "Brewing" ? 
        <>
          <Bag bag={bag} onDraw={handleDraw} brewOver={brewOver} onStopDrawing={handleStopDrawing}/>

          <Cauldron cauldron={cauldron} totalWhites={totalWhites} exploded={exploded} lastTokenPosition={lastTokenPosition} brewOver={brewOver} scoringSpace={scoringSpace}/>
        </> : 

        currentPhase === "Rubies" && exploded ? <ExplodedModal onPhaseIndex={handlePhaseIndex}/> :

        currentPhase === "Shop" ? <Shop player={player} supply={supply} onShop={handleShop}/> : null
      }
      
    </>
  )
}

export default App
