import { userState } from "react";

function App(){
    const [score, setScore] = usestate(0);
    const [balls, setBalls] = userState(0);
    const [wickets, setWickets] = userState(0);

    const play = (runs) => {
        if (balls >= 12 || wickets >= 10)
            return;
        setScore(score + runs);
        setBalls(balls + 1);
    };
    const wicket = () => {
        if (balls >= 12 || wickets >= 10) return;
        setWickets(wickets + 1);
        setBalls(balls+1);
    };
    return(
        <> style = {{ textAlign: "center"}}
        <h1> Cricket Score Board </h1>
        <h2> Cricket Score </h2>
        <button onClick= { () => play(0)}>+0 </button>
        <button onClick= { () => play(1)}>+0 </button>
        <button onClick= { () => play(2)}>+0 </button>
        <button onClick= { () => play(3)}>+0 </button>
        <button onClick= { () => play(4)}>+0 </button>
        <button onClick= { () => play(5)}>+0 </button>
        <button onClick= { () => play(6)}>+0 </button>
        <button onClick= { () => play(7)}>+0 </button>
        <button onClick= {wicket}>W</button>
        <hr />
        <h3>Overs: {Math.floor(balls /6)}.{balls % 6}</h3>
        <h3> Balls:{balls}/12</h3>
        <hr />
        <h3>Wickets: {wickets}/10</h3>
        <hr />
        <button onClick={rest}>Rest</button>
        {balls === 12 && <h2> Innings Over</h2>}
        {wickets === 10 && <h2> All out</h2>}
        </>
    )
}