import React from "react";

function Student({name,age})
{
    return (
        <div>
            <h2>{name}</h2>
            <p>Age:{age}</p>
        </div>
    );
}

function Pprops()
{
    return (
        <div>
            <h1>Props example</h1>
            <Student name="Nethra" age={10}/>
            <Student name="Sabi" age={1}/>
            <Student name="Nanditaa" age={2000}/>
            <Student name="Neema" age={20000}/>
        </div>
    );
}

export default Pprops;