import {Link} from "react-router-dom"
const NotFound=()=>{
    return(
        <>
           <h1 style={{textAlign:"center",color:"red",textDecoration:"none"}}>404 Page Not Found Error</h1>
           <div>
                 <Link to="./" style={{marginLeft:"100vh",color:"white",fontSize:"5vh",textDecoration:"none"}}>
                   ← Back
                 </Link>
                 </div>
           
        </>
    )
}
export default NotFound;