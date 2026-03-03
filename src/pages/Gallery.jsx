import { useEffect,useState } from "react";
import { apiGet } from "../utils/api";
import AlbumCard from "../components/AlbumCard";

export default function Gallery(){

const [albums,setAlbums] = useState([]);

useEffect(()=>{
loadAlbums();
},[]);

const loadAlbums = async()=>{

const data = await apiGet("albums");

setAlbums(data);

};

return(

<div style={{padding:"40px"}}>

<h2>Couple Albums</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",
gap:"20px"
}}>

{albums.map(a=>(
<AlbumCard key={a.albumId} album={a}/>
))}

</div>

</div>

);

}