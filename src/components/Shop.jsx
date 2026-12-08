import {useState} from 'react'
import ingredients from '../data/ingredients.json'

export default function Shop({player, supply}) {

    //STATES
    const [cart, setCart] = useState([])
    const [error, setError] = useState("")

    //FUNCTIONS
    const cantAfford = (cost) => player.money < cost

    const handleCart = (colour, name, value, cost) => {
        const newItem = {colour, name, value, cost}
        setError("")

        if (cart.length === 2) {
            setError("Cart is full!")
            return 
        } else if (cart[0]?.colour === newItem.colour) {
            setError("Cannot purchase two of the same colour!")
            return
        } else if (cart.length < 2) {
            setCart([...cart, newItem])
        }

    }


    return (
        <>
            <h1>SHOP</h1>
            <h2>Available Funds: {player.money}</h2>

            <h2>CART</h2>
            {cart.length > 0 ?  cart.map(info => <p key={info.colour}>{info.name} {info.value}, {info. cost}</p>) : "Cart is empty"}
            {error !== "" ? error : null}

            <h2>{ingredients.orange.name}</h2>
            <p>{ingredients.orange.effect}</p>
            {Object.keys(ingredients.orange.quantity).map(value => (
                <div key={value}>
                    <p>{value}: {ingredients.orange.cost[value]}</p>
                    <p>{supply["orange"][value]} left</p>
                    <button onClick={() => handleCart("orange", ingredients.orange.name, value, ingredients.orange.cost[value])} disabled={cantAfford(ingredients.orange.cost[value])}>Purchase</button>
                </div>
            ))}
        </>
    )
}