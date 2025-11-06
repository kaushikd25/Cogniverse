// components/Chat.jsx
import React, { useEffect, useRef, useState } from "react";
import AgentBubble from "./AgentBubble";
import InputBar from "./InputBar";
import { motion } from "framer-motion";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: "wai", agent: "Cogniverse", content: "Welcome — type a prompt and our AI team will collaborate.", time: "" }
  ]);
  const [prompt, setPrompt] = useState("");
  const [working, setWorking] = useState(false);
  const [typingAgent, setTypingAgent] = useState(null);
  const feedRef = useRef();

  useEffect(() => {
    feedRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typingAgent]);

  const pushMessage = (m) => setMessages(prev => [...prev, m]);

  const runAgents = async (text) => {
    setWorking(true);
    setTypingAgent("DevAgent");
    try {
      const resp = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text })
      });
      const data = await resp.json();
      // if API returns 'agents' array use it; else try result/result
      const agents = data.agents || (data.result ? [{ agent: "Agent", content: data.result }] : []);
      // sequentially append with typing indicator
      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];
        setTypingAgent(a.agent || `Agent ${i+1}`);
        await new Promise(r => setTimeout(r, 700 + i * 500));
        pushMessage({ id: `${a.agent}-${Date.now()}`, agent: a.agent || "Agent", content: a.content || a.result || a });
      }
    } catch (err) {
      console.error(err);
      pushMessage({ id: `err-${Date.now()}`, agent: "System", content: "Error generating response. Check console." });
    } finally {
      setTypingAgent(null);
      setWorking(false);
    }
  };

  const handleSend = () => {
    if (!prompt.trim() || working) return;
    const userMsg = { id: `u-${Date.now()}`, agent: "You", content: prompt, time: "" };
    pushMessage(userMsg);
    const toSend = prompt;
    setPrompt("");
    runAgents(toSend);
  };

  return (
    <div className="container-screen">
      <div className="app-card">
        <div className="card-header">
          <div className="app-title">
            <div className="logo">CO</div>
            <div>
              <div style={{fontWeight:700}}>Cogniverse</div>
              <div className="meta">AI agents collaborating — Dev • UX • Analyst</div>
            </div>
          </div>

        </div>

        {/* Left column: Agents */}
        <div className="left-col">
          <div style={{fontSize:13,fontWeight:600,color:"#0b1220"}}>Agents</div>
          <div className="agent-list">
            <div className="agent-compact">
              <div style={{width:40,height:40,borderRadius:10,background:"linear-gradient(135deg,#0f4c81,#226fb8)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>DA</div>
              <div>
                <div style={{fontWeight:600}}>DevAgent</div>
                <div className="meta">Code & architecture</div>
              </div>
            </div>

            <div className="agent-compact">
              <div style={{width:40,height:40,borderRadius:10,background:"#f1f5f9",color:"#0b1220",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>UX</div>
              <div>
                <div style={{fontWeight:600}}>UXAgent</div>
                <div className="meta">Flows & features</div>
              </div>
            </div>

            <div className="agent-compact">
              <div style={{width:40,height:40,borderRadius:10,background:"#fff7ed",color:"#92400e",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>AN</div>
              <div>
                <div style={{fontWeight:600}}>AnalystAgent</div>
                <div className="meta">Metrics & roadmap</div>
              </div>
            </div>
          </div>

          
        </div>

        {/* Center feed */}
        
        <div className="center-col">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12, marginBottom: 24}}>
            <div style={{fontSize:16,fontWeight:700}}>Collaboration Feed</div>
            
          </div>

          <div className="feed" id="feed-scroll" aria-live="polite">
            {messages.length === 0 && <div className="empty-hint">Start with a prompt — the team will reply in sequence.</div>}

            {messages.map(msg => {
              if (msg.agent === "You") {
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="msg-row"
                    style={{ justifyContent: "flex-end" }}
                  >
                    <div className="msg-bubble msg-user" style={{whiteSpace:"pre-wrap"}}>{msg.content}</div>
                  </motion.div>
                );
              }
              return <AgentBubble key={msg.id} agent={msg.agent} content={msg.content} time={msg.time} />;
            })}

            {/* Typing indicator */}
            {typingAgent && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="msg-row"
                style={{ alignItems: "center" }}
              >
                <div style={{flex: "0 0 44px"}}>
                  <div style={{width:40,height:40,borderRadius:10,background:"linear-gradient(135deg,#0f4c81,#226fb8)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>
                    {typingAgent.split(" ").map(s => s[0]).join("").slice(0,2)}
                  </div>
                </div>

                <div style={{display:"flex",flexDirection:"column",gap:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:13,fontWeight:600}}>{typingAgent}</div>
                    <div className="meta">thinking…</div>
                  </div>

                  <div className="msg-bubble" style={{display:"inline-flex",alignItems:"center"}}>
                    <div className="typing"><div className="dot"/><div className="dot"/><div className="dot"/></div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={feedRef} />
          </div>

          <div>
            <InputBar value={prompt} onChange={setPrompt} onSend={handleSend} disabled={working} />
          </div>
        </div>

        {/* Right inspector */}
        <div className="right-col">
          <div style={{fontWeight:700}}>Inspector</div>
          <div className="meta" style={{marginTop:8}}>Summary, quick actions, and recent logs</div>

          <div style={{marginTop:18}}>
            <div style={{fontWeight:600}}>Quick actions</div>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:10}}>
              <button onClick={()=>{navigator.clipboard?.writeText("Build a food recipe app")}} style={{padding:10,borderRadius:10,border:"1px solid rgba(15,76,129,0.06)",background:"white"}}>Use example prompt</button>
              <button onClick={async ()=>{ const r=await fetch("/api/logs"); const j=await r.json(); console.log(j); alert("Loaded logs to console."); }} style={{padding:10,borderRadius:10,background:"linear-gradient(90deg,#0f4c81,#226fb8)",color:"white"}}>Show recent logs</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
