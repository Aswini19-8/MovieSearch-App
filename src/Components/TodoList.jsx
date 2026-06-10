const TodoList=({list})=>{
    return(
  <div className='lists'>
      <ul className='ul'>
        <li className='li'>{list}
          <div style={{marginRight:"10px" , columnGap:"10px"}}>
          <button>Edit</button>
          <button>Delete</button>
          </div>
        </li>
        </ul>
        </div>
    )
}
export default TodoList;