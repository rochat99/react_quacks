export default function Bag({bag, onDraw, brewOver, onStopDrawing}) {
    return(
        <>
            <p>Chips in bag: {bag.length}</p>
            <button onClick={onDraw} disabled={brewOver}>Draw</button>
            <button onClick={onStopDrawing} disabled={brewOver}>Stop</button>
        </>
    )
}