import React,{useState} from "react";

function App(){
   
  //step 1:Create state
  const[name,setName]=useState("");

  return(
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h1>Live Input Examples</h1>
      <input
      type="text"
      placeholder="Enter your Name"
      value={name}
      onChange={(e)=> setName(e.target.value)}
      />
      <h1>{name}</h1>

    </div>
  );
   
  }


export default App;
  