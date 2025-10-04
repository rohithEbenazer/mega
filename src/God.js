import React from 'react';
function God(){
    const name="footer";
    const changeWord=()=>{
        const list=["Earn","Grow","Give"];
        const randomIndex=Math.floor(Math.random()* list.length);
        return list[randomIndex];
    }


    return(

        <div>
            <p>{name}</p>
            <p>{changeWord()} "money"</p>
        </div>
    );
}
export default God;