import { useState } from "react";
import { apiPost } from "../utils/api";

export default function ContactForm(){

const [form,setForm] = useState({});

const submit = async()=>{

await apiPost({
action:"contact",
...form
});

alert("Enquiry Sent");

};

return(

<div>

<h2>Booking Enquiry</h2>

<input
placeholder="Name"
onChange={e=>setForm({...form,name:e.target.value})}
/>

<input
placeholder="Email"
onChange={e=>setForm({...form,email:e.target.value})}
/>

<input
placeholder="Phone"
onChange={e=>setForm({...form,phone:e.target.value})}
/>

<input
placeholder="Package"
onChange={e=>setForm({...form,package:e.target.value})}
/>

<input
type="date"
onChange={e=>setForm({...form,bookingDate:e.target.value})}
/>

<textarea
placeholder="Message"
onChange={e=>setForm({...form,message:e.target.value})}
/>

<button onClick={submit}>
Send
</button>

</div>

);

}