export default function Cauldron({cauldron, totalWhites, exploded, lastTokenPosition, brewOver, scoringSpace}) {

    //variable to hold last chip drawn from cauldron
    const lastChip = cauldron.at(-1)

    return(
        <>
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