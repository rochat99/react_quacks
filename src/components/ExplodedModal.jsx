export default function ExplodedModal({onPhaseIndex}) {

return(
    <>
        <h1>Uh Oh! You exploded!</h1>
        <p>You need to make a choice: receive victory points or go to the shop.</p>
        <p>Which will it be?</p>
        <button onClick={() => onPhaseIndex()}>Get Victory Points</button>
        <button onClick={() => onPhaseIndex("Shop")}>Go Shopping</button>
    </>
)

}