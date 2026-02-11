import { useReducer } from "react"

const initialState = {count:0}

function countReducer(state, action){
    switch(action.type){
        case 'INCREAMENT':
            return {count : (state.count+1)}
        case 'DECREAMENT':
            return {count : (state.count-1)}
        case 'RESET':
            return {count : 0}
        default:
            return state

    }
}

const CounterReducer = ()=>{
    const [state, dispatch] = useReducer(countReducer, initialState)
    return(

        <>
    <div className="container w-25 mx-auto text-center">CounterReducer
        <h3>Count:{state.count}</h3>
        <button onClick={()=>dispatch({type:'INCREAMENT'})}>INCREAMENT</button>
        <button  onClick={()=>dispatch({type:'DECREAMENT'})}>DECREAMENT</button>
        <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>
    </div>
        </>
    )
}

export default CounterReducer;
