import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";
import { apiGet } from "../utils/api";
import ImageGrid from "../components/ImageGrid";

export default function AlbumView(){

const { id } = useParams();

const [images,setImages] = useState([]);

useEffect(()=>{
loadImages();
},[]);

const loadImages = async()=>{

const data = await apiGet("albumImages",{albumId:id});

setImages(data);

};

return(

<div style={{padding:"40px"}}>

<h2>Album Images</h2>

<ImageGrid images={images}/>

</div>

);

}