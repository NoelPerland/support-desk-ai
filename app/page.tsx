import SampleInbox from "./sample-inbox";
import Link from "next/link";

export default function Home() {
  return <main className="support dispatch-home">
    <header className="site-nav"><Link className="brand" href="/"><span className="brand-icon">r.</span>Reply Desk</Link><nav aria-label="Main"><a href="#sample">Practice inbox</a><Link className="button dark" href="/workspace">Open inbox ↗</Link></nav></header>
    <section className="dispatch-intro">
      <div className="dispatch-heading"><h1>What needs<br/>a reply?</h1><div><p>Read the request, check the facts, and leave the next person a clear handoff.</p><Link className="button accent" href="/workspace?new=ticket">Write a reply →</Link></div></div>
    </section>
    <SampleInbox />
    <section id="workflow" className="dispatch-workflow"><h2>A short route to resolution.</h2><ol><li><h3>Capture</h3><p>Paste the request and add approved company policies.</p></li><li><h3>Review</h3><p>Check the priority, reasoning, reply and next steps. Edit freely.</p></li><li><h3>Resolve</h3><p>Save the ticket, track its status, then copy or export the reply.</p></li></ol></section>
    <section id="boundaries" className="dispatch-boundaries"><h2>You stay responsible for the reply.</h2><div><h3>Drafts, never automatic messages</h3><p>AI helps with triage and wording. Check facts and policy before sending a response through your own channels.</p></div><div><h3>A browser-bound demo</h3><p>Guest work stays available in this browser for up to 30 days. Export important tickets and avoid confidential customer information.</p></div></section>
    <footer className="site-footer"><Link className="brand" href="/">Reply Desk</Link><span>Designed & built by Noel Perland</span><a href="https://github.com/NoelPerland/support-desk-ai" target="_blank" rel="noreferrer">Explore the source ↗</a></footer>
  </main>;
}
