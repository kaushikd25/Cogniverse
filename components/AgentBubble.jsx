// components/AgentBubble.jsx
import React from "react";
import { motion } from "framer-motion";

export default function AgentBubble({ agent = "Agent", content, time }) {
  const initials = agent.split(" ").map(s => s[0]).join("").slice(0,2);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="msg-row"
    >
      <div style={{flex: "0 0 44px"}}>
        <div style={{
          width:44,height:44,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",
          background:"linear-gradient(135deg,#0f4c81,#226fb8)", color:"white", fontWeight:700
        }}>{initials}</div>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:6}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{fontSize:13,fontWeight:600}}>{agent}</div>
          <div className="meta">{time || ""}</div>
        </div>

        <div className="msg-bubble" style={{ whiteSpace: "pre-wrap" }}>
          {content}
        </div>
      </div>
    </motion.div>
  );
}
