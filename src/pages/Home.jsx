import { Link } from "react-router-dom";

export default function Home(){

return(

<div>

<section style={{
height:"70vh",
display:"flex",
alignItems:"center",
justifyContent:"center",
flexDirection:"column",
background:"#f5f5f5"
}}>

<h1>Wedding Photography Studio</h1>

<p>Capturing your beautiful moments</p>

<Link to="/gallery">
<button style={{padding:"12px 20px"}}>
View Albums
</button>
</Link>

</section>

</div>

);

}