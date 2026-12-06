import {useState} from 'react'
import ingredients from '../data/ingredients.json'

export default function Shop({player}) {

    const [cart, setCart] = useState([])

    const cantAfford = (cost) => player.money < cost

    const handleCart = (name, value, cost) => {
        return <p>{name} {value}, {cost}</p>
    }

    return (
        <>
            <h1>SHOP</h1>
            <h2>Available Funds: {player.money}</h2>

            <h2>CART</h2>
            {cart.length > 0 ? cart.map(item => (<p>{item.name} {item.value}, {item.cost}</p>)) : "Cart is empty"}

            <h2>{ingredients.orange.name}</h2>
            <p>{ingredients.orange.effect}</p>
            {Object.keys(ingredients.orange.quantity).map(value => (
                <div key={value}>
                    <p>{value}: {ingredients.orange.cost[value]}</p>
                    <p>{ingredients.orange.quantity[value]} left</p>
                    <button onClick={handleCart} disabled={cantAfford(ingredients.orange.cost[value])}>Purchase</button>
                </div>
            ))}
        </>
    )
}