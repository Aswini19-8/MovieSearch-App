import {Link} from "react-router-dom";
import { Home} from "lucide-react"; 
const Navibar=()=>{
    return(
        <>
        <div style={{backgroundColor:"orange",height:"5vh",textAlign:"end"}}>
        <Link to="./" style={{color:"white",textDecoration:"none",fontSize:"3vh",marginRight:"5vh"}}><Home size={24}/> Home</Link>
        </div>
        </>
    )
}
export default Navibar;