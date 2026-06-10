// import { useState } from 'react'
// import './App.css'
// import TodoList from './Components/TodoList'
// function App() {
//  const[newTask,SetNewTask]=useState("");
//  const[taskslist,SetTasksList]=useState(["writing notes","complete tasks","task2","dd"]);
//  const handleInput=(e)=>{
//   let value=e.target.value;
//   SetNewTask(value);
  
//  }
// const addTask=()=>{
// //  console.log(newTask);
//  SetTasksList(prev=>{
//   const updated=[...prev,newTask];
//   return updated;
//  });
//   console.log(taskslist);

// }
//   return (
    
//     <div style={{display:"flex",justifyContent:"center"}}>
       
//       <div className='tasks' style={{display:"flex", justifyContent:"center", alignItems:"center"

//       }}>
//         <h1 style={{textAlign:"center"}}>my to do list</h1>
//         <div className='input'>
//     <input type='text' placeholder='enter tour tasks' onChange={ (e)=>{
//       handleInput(e);
//     }} value={newTask} />
//     <button className='button' onClick={()=>{addTask()} } >+</button>
//     </div>
//     {
//       taskslist.map((tasks,index)=>{
//         return <TodoList key={index} list={tasks}/>
//       })
//     }
//      {/* <TodoList list={"complete tasks"}/>
//      <TodoList list={"learinig concepts"}/> */}
     

//      </div>
//     </div>
//   )
// }

// export default App;


import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import NotFound from "./Components/NotFound";
import Navibar from "./Components/Nav";

// import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
function App() {
  return (
    <>
   <Navibar></Navibar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies"  element={<Home/>}></Route>
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/*" element={<NotFound/>}></Route>
      </Routes>
      </>
  );
}

export default App;