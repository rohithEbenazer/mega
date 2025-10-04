import React from 'react'
import Items from "./Items";
const Content =({items,handleCheckbox,deleteItem}) =>{
 return (
    <main>
      {(items.length)?(
        
        <Items  items={items}
              handleCheckbox={handleCheckbox}
              deleteItem={deleteItem}/>
        
      
      ):(
        <p>list is empty</p>
      )
}
    </main>
  )
}

export default Content