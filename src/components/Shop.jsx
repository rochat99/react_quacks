import {useState} from 'react'
import ingredients from '../data/ingredients.json'

export default function Shop({player, supply, onShop}) {

    //STATES
    const [cart, setCart] = useState([])
    const [error, setError] = useState("")

    //FUNCTIONS
    const cantPurchase = (cost, colour, value) => playerFunds < cost || supply[colour][value] === 0

    const handleCart = (colour, value) => {
        const newItem = {colour, value: Number(value)}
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

    const handleRemoveItem = (item) => {
        const updatedCart = cart.filter((object) => object.colour !== item.colour)
        setCart(updatedCart)
        setError("")
    }

    //VARIABLES
    const cartCost = cart.reduce((sum, item) => { return sum + ingredients[item.colour].cost[item.value]}, 0)
    const playerFunds = player.money - cartCost

    return (
        <>
            <h1>SHOP</h1>
            <h2>Available Funds: {playerFunds}</h2>

            <h2>CART</h2>
            {cart.length > 0 ?  cart.map(info => (
                <div key={info.colour}>
                    <p>{ingredients[info.colour].name} {info.value}, {ingredients[info.colour].cost[info.value]}</p>
                    <button onClick={() => handleRemoveItem(info)}>Remove</button>
                </div>))
             : "Cart is empty"}
            {error !== "" ? error : null}
            <p>CART TOTAL: {cartCost}</p>
            <button onClick={() => onShop(cart)}>Done Shopping</button>

            <h2>{ingredients.orange.name}</h2>
            <p>{ingredients.orange.effect}</p>
            {Object.keys(ingredients.orange.quantity).map(value => (
                <div key={value}>
                    <p>{value}: {ingredients.orange.cost[value]}</p>
                    <p>{supply["orange"][value]} left</p>
                    <button onClick={() => handleCart("orange", value)} disabled={cantPurchase(ingredients.orange.cost[value], "orange", value)}>Purchase</button>
                </div>
            ))}
        </>
    )
}