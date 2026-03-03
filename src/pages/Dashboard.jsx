import { useState } from "react";
import { apiPost } from "../utils/api";

export default function Dashboard(){

const [coupleName,setCoupleName] = useState("");
const [albumId,setAlbumId] = useState(null);
const [images,setImages] = useState("");

const createAlbum = async()=>{

const res = await apiPost({
action:"createAlbum",
coupleName
});

setAlbumId(res.albumId);

alert("Album Created");

};

const uploadImages = async()=>{

const imageUrls = images.split("\n");

await apiPost({
action:"addImages",
albumId,
imageUrls
});

alert("Images Uploaded");

};

return(

<div style={{padding:"40px"}}>

<h2>Admin Dashboard</h2>

<h3>Create Couple Album</h3>

<input
placeholder="Couple Name"
onChange={e=>setCoupleName(e.target.value)}
/>

<button onClick={createAlbum}>
Create Album
</button>

{albumId && (

<>

<h3>Upload Images</h3>

<textarea
rows="6"
placeholder="Paste image URLs"
onChange={e=>setImages(e.target.value)}
/>

<button onClick={uploadImages}>
Upload Images
</button>

</>

)}

</div>

);

}