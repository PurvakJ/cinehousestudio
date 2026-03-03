import { useState } from "react";
import { apiPost } from "../utils/api";

export default function ReviewForm(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [description,setDescription] = useState("");
const [rating,setRating] = useState(5);

const submit = async()=>{

await apiPost({
action:"addReview",
name,
email,
description,
rating
});

alert("Review submitted");

};

return(

<div>

<h2>Leave Review</h2>

<input placeholder="Name" onChange={e=>setName(e.target.value)}/>
<input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>

<textarea
placeholder="Review"
onChange={e=>setDescription(e.target.value)}
/>

<input
type="number"
min="1"
max="5"
onChange={e=>setRating(e.target.value)}
/>

<button onClick={submit}>Submit</button>

</div>

);

}