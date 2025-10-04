import React from 'react'
import { FaTrashAlt } from "react-icons/fa";

const Items = ({items,handleCheckbox,deleteItem}) => {
  return (
    <div>
        <ul>
        {items.map((item)=>(
          <li className="item" key={item.id}>
          <input type="checkbox" checked={item.checked} onChange={()=>{handleCheckbox(item.id)} }/>
          <label onClick={()=>{handleCheckbox(item.id)}} style={item.checked ? {textDecoration:"line-through"}:null}>{item.content}</label>
          <FaTrashAlt role="button" tabIndex="0" onClick={()=>{deleteItem(item.id)}}/>
        </li>))}
      </ul>
    </div>
  )
}

export default Items;