"use client";

import { useState } from "react";
import { Bell, Search, Wallet, Check, AlertTriangle, Info, X } from "lucide-react";
import { mockNotifications } from "@/data/mockData";

export default function Navbar({ title }: { title: string }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  return (
    <header style={{position:"sticky",top:0,zIndex:20,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 24px",background:"rgba(13,18,32,0.8)",borderBottom:"1px solid #1A2540",backdropFilter:"blur(12px)"}}>
      <div>
        <h1 style={{fontWeight:600,color:"white",fontSize:"16px",margin:0}}>{title}</h1>
        <p style={{fontFamily:"monospace",fontSize:"10px",color:"#475569",margin:0}}>
          {new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
        </p>
      </div>

      <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
        <div style={{position:"relative",display:"flex",alignItems:"center"}}>
          <Search size={14} color="#475569" style={{position:"absolute",left:"12px"}} />
          <input
            type="text"
            placeholder="Search blobs, addresses..."
            style={{paddingLeft:"36px",paddingRight:"16px",paddingTop:"8px",paddingBottom:"8px",background:"rgba(0,0,0,0.3)",border:"1px solid #1A2540",borderRadius:"8px",fontSize:"13px",color:"#cbd5e1",width:"220px",outline:"none",fontFamily:"inherit"}}
          />
        </div>

        <div style={{position:"relative"}}>
          <button
            style={{width:"36px",height:"36px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"8px",background:"rgba(255,255,255,0.05)",border:"1px solid #1A2540",cursor:"pointer"}}
          >
            <Bell size={16} color="#94a3b8" />
            {unread > 0 && (
              <span style={{position:"absolute",top:"-4px",right:"-4px",width:"16px",height:"16px",background:"#00E5FF",color:"#080C14",fontSize:"9px",fontWeight:"bold",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
                {unread}
              </span>
            )}
          </button>
          {notifOpen && (
            <div style={{position:"absolute",right:0,top:"44px",width:"300px",background:"#0D1220",border:"1px solid #1A2540",borderRadius:"12px",zIndex:50,overflow:"hidden"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",borderBottom:"1px solid #1A2540"}}>
                <p style={{fontSize:"14px",fontWeight:600,color:"white",margin:0}}>Notifications</p>
                <button onClick={() => setNotifications(prev => prev.map(n => ({...n,read:true})))} style={{fontSize:"11px",color:"#00E5FF",background:"none",border:"none",cursor:"pointer"}}>Mark all read</button>
              </div>
              {notifications.map((n) => (
                <div key={n.id} style={{padding:"12px 16px",borderBottom:"1px solid rgba(26,37,64,0.5)",background:n.read?"transparent":"rgba(255,255,255,0.02)"}}>
                  <p style={{fontSize:"12px",fontWeight:600,color:"white",margin:"0 0 4px"}}>{n.title}</p>
                  <p style={{fontSize:"12px",color:"#64748b",margin:"0 0 4px"}}>{n.message}</p>
                  <p style={{fontSize:"10px",fontFamily:"monospace",color:"#334155",margin:0}}>{n.timestamp}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="btn-primary">
          <Wallet size={14} />
          <span>Connect Wallet</span>
        </button>
      </div>
    </header>
  );
}
