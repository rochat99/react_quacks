export default function PlayerStats({player}) {
    return(
        <>
            <h3>Player Resources</h3>
            <p>Victory Points: {player.vp}</p>
            <p>Money: {player.money}</p>
            <p>Rubies: {player.rubies}</p>
            <p>{player.flask ? "Flask is full" : "Flask is empty"}</p>
        </>
    )
}