import React from 'react'
import { FaPlus } from "react-icons/fa";
import{useRef} from 'react'


const AddItem = ({newItem,setNewItem,handleSubmit}) => {
  const inputRef=useRef()
  return (
    <form className="addForm" onSubmit={handleSubmit}>
        
        <input 
        ref={inputRef}
        className="searchForm" 
        type="text" 
        placeholder="Add new items"
        required
        value={newItem}
        onChange={(e)=>setNewItem(e.target.value)}
        />
        <button onClick={()=>inputRef.current.focus()}><FaPlus/></button>
    </form>
    
  )
}

export default AddItem