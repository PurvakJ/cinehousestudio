import { useState } from "react";
import { apiPost } from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function AdminLogin(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const login = async()=>{

const res = await apiPost({
action:"login",
username,
password
});

if(res.success){

navigate("/dashboard");

}else{

alert("Invalid login");

}

};

return(

<div style={{padding:"40px"}}>

<h2>Admin Login</h2>

<input
placeholder="Username"
onChange={e=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={e=>setPassword(e.target.value)}
/>

<button onClick={login}>
Login
</button>

</div>

);

}