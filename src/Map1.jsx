import React from 'react'
function Map1(){
    const name=["sabi","sri","eshwar","sabi","sri","eshwar"];
    return (
        <div>
            {name.map((item,index)=>{
                return <p key={index}>{item}</p>
            })}
        </div>
    )
}
export default Map1