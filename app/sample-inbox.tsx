"use client";
import { useState } from "react";

const tickets = [
  { title:"Charged twice this month", name:"Alex", category:"Billing", priority:"High", message:"I see two charges for the same subscription this month. Can you check before I close our books?", reply:"Hi Alex, I can help check both charges. Could you share the invoice references and the dates shown? Please leave out any card details.", next:"Compare the invoice references before offering a refund." },
  { title:"Move a team seat", name:"Sam", category:"Account", priority:"Medium", message:"A teammate left and someone else needs their seat. Can I transfer it without losing our project?", reply:"Hi Sam, could you confirm who manages billing for your workspace? We can walk them through the seat change once we verify the account.", next:"Verify the workspace admin and check the seat-transfer policy." },
  { title:"Find last month’s invoice", name:"Jo", category:"Billing", priority:"Low", message:"Our accountant needs last month’s invoice. Where can I find a copy?", reply:"Hi Jo, I can help you locate that invoice. Which billing month and workspace should I look up?", next:"Confirm the billing contact before sharing a copy." },
];

export default function SampleInbox() {
  const [active,setActive] = useState(0);
  const [reviewed,setReviewed] = useState<number[]>([]);
  const ticket = tickets[active];
  const done = reviewed.includes(active);
  return <section id="sample" className="dispatch-sample" aria-label="Interactive sample inbox">
    <div className="dispatch-sample-head"><strong>Practice inbox</strong><span>Fictional conversations</span></div>
    <div className="dispatch-sample-grid"><div className="sample-queue">
      {tickets.map((item,i) => <button key={item.name} className={"sample-row "+(i===active?"active":"")} aria-pressed={i===active} onClick={()=>setActive(i)}>
        <span><strong>{item.title}</strong><small>{item.name} · {item.category}</small></span><span className="priority">{reviewed.includes(i)?"Reviewed":item.priority}</span>
      </button>)}
    </div><div className="sample-review">
      <div className="review-heading"><strong>{ticket.name} wrote</strong><span>{ticket.category}</span></div>
      <h2>{ticket.message}</h2><h3>Suggested reply</h3><blockquote>{ticket.reply}</blockquote>
      <div className="sample-next"><strong>Internal next step</strong><p>{ticket.next}</p></div>
      <button className="button accent" onClick={()=>setReviewed(done?reviewed.filter(i=>i!==active):[...reviewed,active])}>{done?"Reopen request":"Mark reviewed"}</button>
      <span className="review-status" role="status">{done?"Reviewed":"Needs review"}</span>
    </div></div></section>;
}
