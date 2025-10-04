import React from 'react'

const Footer = (props) => {  
  return (
    
    <footer>
       <p>{props.length} {props.length===1?"list":"lists"} items</p></footer>
  )
}

export default Footer