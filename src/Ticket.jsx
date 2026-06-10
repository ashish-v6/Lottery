import { v4 } from "uuid"
import TicketNum from "./TicketNum"

export default function Ticket({ticket}){
    return <div>
        {ticket.map((ele) =>{
            return <TicketNum num={ele} key={v4()}/>
        })}
    </div>
}