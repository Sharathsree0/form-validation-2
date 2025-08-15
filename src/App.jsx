

import React, { useState } from "react";
function App(){
let initialize={username:"",emailid:"",password:""}
const[values,setvalues]=useState(initialize)
const[error,seterror]=useState({})
let handle =(e)=>{const{name,value}=e.target;setvalues({...values,[name]:value})}
function sub(e){e.preventDefault()
    const err={}
if(!values.username.trim()){err.username="Name Required"}else if(!/^[A-Za-z]+$/.test(values.username)){err.username=" Alphabets only valid "}
if(!values.emailid.trim()){err.emailid="Email required"}else if(!values.emailid.includes("@")){err.emailid="Incorrect Format"}
if(!values.password.trim()){err.password="password required"}else if(values.password.length<8){err.password="Must atleast 8 characters"}
    seterror(err)
}
    return(
<div>
    <form onSubmit={sub}>
        <h1>Form Validation</h1>
        <div><label>User Name <br /><input type="text" name="username" placeholder="Enter username"value={values.username} onChange={handle}/>{error.username&&<p style={{color:"red"}}>{error.username}</p>}</label></div>
        <div><label>Email id <br /><input type="text" name="emailid" placeholder="Enter Email id"value={values.emailid} onChange={handle} />{error.emailid&&<p style={{color:"red"}}>{error.emailid}</p>}</label></div>
        <div><label>Password <br /><input type="password" name="password" placeholder="Enter Password"value={values.password}onChange={handle}  />{error.password&&<p style={{color:"red"}}>{error.password}</p>}</label></div>
        <button type="submit">Submit</button>
    </form>
</div>

    )
}
export default App;

