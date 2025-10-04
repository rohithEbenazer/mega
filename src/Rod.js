import React from 'react';
function Rod(){
    const name="header";
    const color={color:'red',backgroundColor:'black',fontSize:'50',borderShadow:'2px'};

    return(

        <div>
            <h1 style={color}>{name}</h1>
            
        </div>
    );
}
export default Rod;