"use client";
import { useEffect, useRef, useState } from "react";

type ResponseTemplate = { id: string; title: string; text: string };
const limit = 30;

export default function ResponseLibrary({ scope, reply, onInsert }: {
  scope: string;
  reply: string;
  onInsert: (text: string) => void;
}) {
  const key = "reply-desk-responses:" + scope;
  const dialog = useRef<HTMLDialogElement>(null);
  const [templates, setTemplates] = useState<ResponseTemplate[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const [pendingDelete, setPendingDelete] = useState(false);

  useEffect(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(value)) setTemplates(value.filter(item =>
        typeof item?.id === "string" && typeof item.title === "string" && typeof item.text === "string"
      ).slice(0, limit));
    } catch { setNotice("Saved responses are unavailable in this browser."); }
  }, [key]);

  function edit(template?: ResponseTemplate) {
    setSelected(template?.id ?? null);
    setTitle(template?.title ?? "");
    setText(template?.text ?? "");
    setPendingDelete(false);
    setNotice("");
  }

  function store(next: ResponseTemplate[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemplates(next);
      return true;
    } catch { setNotice("Could not save responses in this browser. Your reply is still open."); return false; }
  }

  function save() {
    if (!title.trim() || !text.trim()) { setNotice("Enter a name and a response."); return; }
    if (!selected && templates.length >= limit) { setNotice("Delete a response before adding another."); return; }
    const template = { id: selected ?? crypto.randomUUID(), title: title.trim(), text: text.trim() };
    const next = selected ? templates.map(item => item.id === selected ? template : item) : [...templates, template];
    if (store(next)) { edit(template); setNotice("Response saved."); }
  }

  return <>
    <button className="button response-library-open" type="button" onClick={() => dialog.current?.showModal()}>Saved responses</button>
    <dialog className="response-library" ref={dialog} aria-labelledby="response-library-title">
      <div className="response-heading"><h2 id="response-library-title">Saved responses</h2>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button></div>
      <p>Keep approved phrases for this workspace in this browser.</p>
      <label className="field"><span>Find a response</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <div className="response-options">
        {templates.filter(item => item.title.toLowerCase().includes(query.trim().toLowerCase())).map(item =>
          <button type="button" key={item.id} aria-pressed={selected === item.id} onClick={() => edit(item)}>{item.title}</button>)}
      </div>
      <div className="response-tools">
        <button type="button" onClick={() => edit()}>New response</button>
        <button type="button" disabled={!reply.trim()} onClick={() => { edit(); setText(reply); }}>Use current draft</button>
      </div>
      <label className="field"><span>Response name</span><input value={title} maxLength={70} onChange={event => setTitle(event.target.value)} /></label>
      <label className="field"><span>Response text</span><textarea rows={5} value={text} maxLength={2500} onChange={event => setText(event.target.value)} /></label>
      <div className="response-tools">
        <button type="button" className="button accent" onClick={save}>Save response</button>
        <button type="button" className="button" disabled={!text.trim()} onClick={() => {
          const combined = [reply.trimEnd(), text.trim()].filter(Boolean).join("\n\n");
          if (combined.length > 2500) { setNotice("This response would put the draft over its 2,500-character limit."); return; }
          onInsert(combined);
          dialog.current?.close();
        }}>Append to draft</button>
        {selected && <button type="button" onClick={() => {
          if (!pendingDelete) { setPendingDelete(true); return; }
          if (store(templates.filter(item => item.id !== selected))) { edit(); setNotice("Response deleted."); }
        }}>{pendingDelete ? "Confirm delete" : "Delete response"}</button>}
      </div>
      <p role="status">{notice}</p>
    </dialog>
  </>;
}
