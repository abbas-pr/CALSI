import { ACTIONS } from "./App"
 function Digitbtn({digit,dispatch}){
   return(
       <button onClick={()=>dispatch({type:ACTIONS.ADD_DIGIT,payload:{digit}})}
         >{digit}
         </button>
   )
}
export default Digitbtn;