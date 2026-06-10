import { useState } from "react";
import { getTicket, sum } from "./repo";
import Ticket from "./Ticket";
import Button from "./Button";

export default function Lottery({n, winingMethod}){
    let [ticket, setTicket] = useState(getTicket(n));
    let isWin = winingMethod(ticket,15);
    
    let getNewTicket = () =>{
        setTicket(getTicket(n));
    }
    return(
        <div className="compo">
            <h2>Win your MisFortune</h2>
            <Ticket ticket={ticket}/>
            <Button handler={getNewTicket}/>
            <h3>{isWin && "You won lottery"}</h3>
        </div>
    )
}