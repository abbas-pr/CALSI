import {REACT,useReducer} from 'react'
import Digitbtn from './Digitbtn.jsx'
import Operationbtn from './operationbtn.jsx'
import './App.css'
export const ACTIONS={
  ADD_DIGIT:"add-digit",
  CHOOSE_OPERATION:"choose-operation",
  CLEAR:"clear",
  DELETE_DIGIT:"delete-digit",
  EVALUATE:"evaluate",
}
function reducer(state,{type,payload}){
  switch(type){
    case ACTIONS.ADD_DIGIT:
      if(state.overwrite==true)
      {
        return{
          ...state,
          current:payload.digit,
          overwrite:false,
        }
      }
     if(payload.digit=="0"&& state.current==0){
      return state
     }
     if(payload.digit=="."&&state.current.includes("."))
     {
      return state
     }
      return{
        ...state,
        current:`${state.current||""}${payload.digit}`
  }
  case ACTIONS.CHOOSE_OPERATION:
    
    if(state.current==null&&state.previous==null){
      console.log("1st")
      return state
    }
    if(state.current==null){
      return{
        ...state,
        operation:payload.operation
      }
    }
    if(state.previous==null)
    {
  
      console.log("2st")
    return{
  ...state,
  operation:payload.operation,
  previous:state.current,
  current:null,
    }
  }
  let c=evaluate(state);
  console.log("3st")
  console.log(c);
 return{
  ...state,
   previous:evaluate(state),
  operation:payload.operation,
  current:null,
    }

  case ACTIONS.CLEAR:
    return {

    }
case ACTIONS.EVALUATE:
  if(state.previous==null&& state.current==null&&satisfies.operation==null){
    return{
      state
    }
  }
  return{
    ...state,
    overwrite:true,
    previous:null,
    operation:null,
    current:evaluate(state)
  }
  case ACTIONS.DELETE_DIGIT:
    if(state.overwrite)
    {
      return{
        ...state,
        overwrite:false,
        current:null
      }
    }
    if(state.current==null)return state
    if(state.current.length==1)return{}
    return{
      ...state,
      current:state.current.slice(0,-1)
    }
}
}


function evaluate({current,previous,operation}){
  const prev=parseFloat(previous);
  const  curnt=parseFloat(current);
  if(isNaN(prev)||isNaN(curnt))
  {
    return ""
  }
  let comput="";
  switch(operation){
    case "+":
      comput=prev+curnt;
      break
    case "-":
      comput=prev-curnt;
      break
    case "*":
      comput=prev*curnt;
      break
    case "%":
      comput=prev/curnt;
      break
  }
 return comput.toString()
}


function App() {
const [{current,previous,operation},dispatch]=useReducer(reducer,{});
  return (
    <>
    <div className="cals">
    <div className="out">
    <div className="pre-out">{previous}{operation}</div>
      <div className="current-out">{current} </div>
      </div>
      <button className='span2' onClick={()=>dispatch({type:ACTIONS.CLEAR})}>AC</button>
      <button onClick={()=>dispatch({type:ACTIONS.DELETE_DIGIT})}>DEL</button>
       <Operationbtn operation="%" dispatch={dispatch}/>
      <Digitbtn digit="1" dispatch={dispatch}/>
       <Digitbtn digit="2" dispatch={dispatch}/>
       <Digitbtn digit="3" dispatch={dispatch}/>
       <Operationbtn operation="*" dispatch={dispatch}/>
       <Digitbtn digit="4" dispatch={dispatch}/>
       <Digitbtn digit="5" dispatch={dispatch}/>
       <Digitbtn digit="6" dispatch={dispatch}/>
     <Operationbtn operation="+" dispatch={dispatch}/>
      <Digitbtn digit="7" dispatch={dispatch}/>
        <Digitbtn digit="8" dispatch={dispatch}/>
       <Digitbtn digit="9" dispatch={dispatch}/>
      <Operationbtn operation="-" dispatch={dispatch}/>
      <Digitbtn digit="." dispatch={dispatch}/>
        <Digitbtn digit="0" dispatch={dispatch}/>
      <button className='span2' onClick={()=>dispatch({type:ACTIONS.EVALUATE})}>=</button>
     

      </div>
    </>
  );
}

export default App