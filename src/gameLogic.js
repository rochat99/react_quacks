import ingredients from './data/ingredients.json'

//describe one chip
//write a js object with relevant info
export const startingBag = [
    {colour: "white", value: 1},
    {colour: "white", value: 1},
    {colour: "white", value: 1},
    {colour: "white", value: 1},
    {colour: "white", value: 2},
    {colour: "white", value: 2},
    {colour: "white", value: 3},
    {colour: "orange", value: 1},
    {colour: "green", value: 1}
];

//pull a random token from the bag
export const randomToken = (bag) => {
    const index = Math.floor(Math.random()*bag.length);
    return {
        chip: bag[index], 
        newBag: bag.filter((token, i) => i !== index)
    }
}

//player object holding relevant info
export const startingPlayer = {
    vp: 0,
    money: 0,
    rubies: 1,
    droplet: 0,
    flask: true
}

//object to hold colours and their quantities
export const stock = Object.fromEntries(Object.entries(ingredients).map(([colour, info]) => [colour, info.quantity]))