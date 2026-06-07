"use client";
import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { mockFaucetStatus, mockFaucetHistory } from "@/data/mockData";
import { Wallet, Droplets, CheckCircle2, Clock, XCircle, ExternalLink } from "lucide-react";

export default function FaucetPage() {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState("");
  const [requesting, setRequesting] = useState(false);
  const [done, setDone] = useState(false);

  const handleConnect = () => { setConnected(true); setAddress("0x4f2a8b9c1d3e5f6a7b8c9d0e1f2a3b4c"); };
  const handleRequest = async () => { setRequesting(true); await new Promise(r => setTimeout(r, 2000)); setRequesting(false); setDone(true); };

  return (
    <AppShell title="Faucet Tools">
      <div style={{marginBottom:"24px"}}>
        <h2 style={{fontSize:"24px",fontWeight:700,color:"white",margin:"0 0 4px"}}>Developer Faucet</h2>
        <p style={{fontSize:"14px",color:"#64748b",margin:0}}>Request testnet APT tokens to start building on Shelby Protocol.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"24px"}}>
        <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
          <div className="glass-panel" style={{padding:"20px"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"16px"}}>
              <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:0}}>Faucet Status</p>
              <span style={{fontSize:"11px",padding:"4px 10px",borderRadius:"6px",background:"rgba(52,211,153,0.1)",color:"#34d399",border:"1px solid rgba(52,211,153,0.2)",fontFamily:"monospace"}}>● Operational</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px"}}>
              {[{label:"Balance",value:mockFaucetStatus.balance.toLocaleString(),unit:mockFaucetStatus.token},{label:"Requests Today",value:mockFaucetStatus.requestsToday,unit:"total"},{label:"Per Request",value:mockFaucetStatus.dailyLimit,unit:"APT"}].map(s => (
                <div key={s.label} style={{padding:"12px",borderRadius:"8px",background:"rgba(0,0,0,0.2)",border:"1px solid rgba(26,37,64,0.5)"}}>
                  <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:"0 0 4px",textTransform:"uppercase"}}>{s.label}</p>
                  <p style={{fontSize:"20px",fontWeight:700,color:"white",margin:"0 0 2px"}}>{s.value}</p>
                  <p style={{fontSize:"11px",fontFamily:"monospace",color:"#00E5FF",margin:0}}>{s.unit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={{padding:"20px"}}>
            <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Request Tokens</p>
              <div style={{textAlign:"center",padding:"32px 0"}}>
                <div style={{width:"56px",height:"56px",borderRadius:"12px",background:"rgba(0,229,255,0.1)",border:"1px solid rgba(0,229,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
                  <Wallet size={28} color="#00E5FF" />
                </div>
                <p style={{fontWeight:600,color:"white",margin:"0 0 8px"}}>Connect Your Wallet</p>
                <p style={{fontSize:"14px",color:"#64748b",margin:"0 0 20px"}}>Connect your Aptos wallet to request testnet tokens.</p>
                <button onClick={handleConnect} className="btn-primary" style={{margin:"0 auto"}}>
                  <Wallet size={16} /> Connect Aptos Wallet
                </button>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
                <div style={{display:"flex",alignItems:"center",gap:"12px",padding:"12px",borderRadius:"8px",background:"rgba(52,211,153,0.05)",border:"1px solid rgba(52,211,153,0.15)"}}>
                  <CheckCircle2 size={16} color="#34d399" />
                  <div>
                    <p style={{fontSize:"12px",fontFamily:"monospace",color:"#34d399",margin:0}}>Wallet Connected</p>
                    <p style={{fontSize:"12px",fontFamily:"monospace",color:"#64748b",margin:0}}>{address}</p>
                  </div>
                </div>
                {done ? (
                  <div style={{display:"flex",alignItems:"center",gap:"12px",padding:"16px",borderRadius:"8px",background:"rgba(52,211,153,0.05)",border:"1px solid rgba(52,211,153,0.15)"}}>
                    <CheckCircle2 size={20} color="#34d399" />
                    <div>
                      <p style={{fontWeight:600,color:"#34d399",margin:0}}>Tokens Sent!</p>
                      <p style={{fontSize:"12px",fontFamily:"monospace",color:"#64748b",margin:0}}>10 APT dispatched to your wallet</p>
                    </div>
                  </div>
                ) : (
                  <button onClick={handleRequest} disabled={requesting} className="btn-primary" style={{justifyContent:"center"}}>
                    <Droplets size={16} />
                    {requesting ? "Requesting..." : "Request 10 APT Tokens"}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="glass-panel" style={{padding:"20px"}}>
            <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Request History</p>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr style={{borderBottom:"1px solid #1A2540"}}>
                  {["Address","Amount","Network","Status","Tx"].map(h => (
                    <th key={h} style={{textAlign:"left",fontSize:"11px",fontFamily:"monospace",color:"#475569",textTransform:"uppercase",padding:"8px 12px 8px 0",letterSpacing:"0.05em"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockFaucetHistory.map((r) => (
                  <tr key={r.id} style={{borderBottom:"1px solid rgba(26,37,64,0.5)"}}>
                    <td style={{padding:"10px 12px 10px 0",fontFamily:"monospace",fontSize:"12px",color:"#94a3b8"}}>{r.address.slice(0,10)}...{r.address.slice(-6)}</td>
                    <td style={{padding:"10px 12px 10px 0",fontFamily:"monospace",fontSize:"12px",color:"white"}}>{r.amount} {r.token}</td>
                    <td style={{padding:"10px 12px 10px 0"}}><span className="badge-slate">{r.network}</span></td>
                    <td style={{padding:"10px 12px 10px 0"}}>
                      <span style={{fontSize:"10px",padding:"2px 8px",borderRadius:"6px",background:r.status==="confirmed"?"rgba(52,211,153,0.1)":r.status==="pending"?"rgba(251,191,36,0.1)":"rgba(248,113,113,0.1)",color:r.status==="confirmed"?"#34d399":r.status==="pending"?"#fbbf24":"#f87171"}}>{r.status}</span>
                    </td>
                    <td style={{padding:"10px 0",fontFamily:"monospace",fontSize:"11px",color:"#00E5FF"}}>{r.txHash?r.txHash.slice(0,8)+"...":"—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
          <div className="glass-panel" style={{padding:"20px"}}>
            <p style={{fontSize:"14px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Getting Started</p>
            {[{n:"1",t:"Connect Wallet",d:"Connect your Aptos wallet (Petra, Martian, or Pontem)."},{n:"2",t:"Select Token",d:"Choose APT for gas fees."},{n:"3",t:"Request Tokens",d:"Receive 10 testnet tokens instantly."},{n:"4",t:"Start Building",d:"Use the SDK to upload blobs."}].map(s => (
              <div key={s.n} style={{display:"flex",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"24px",borderRadius:"50%",background:"rgba(0,229,255,0.1)",border:"1px solid rgba(0,229,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{fontSize:"10px",fontFamily:"monospace",color:"#00E5FF",fontWeight:700}}>{s.n}</span>
                </div>
                <div>
                  <p style={{fontSize:"12px",fontWeight:600,color:"white",margin:"0 0 2px"}}>{s.t}</p>
                  <p style={{fontSize:"12px",color:"#64748b",margin:0}}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-panel" style={{padding:"20px"}}>
            <p style={{fontSize:"13px",fontWeight:600,color:"white",margin:"0 0 12px"}}>Supported Wallets</p>
            {["Petra Wallet","Martian Wallet","Pontem Wallet"].map(w => (
              <div key={w} style={{display:"flex",alignItems:"center",gap:"8px",padding:"8px 0",borderBottom:"1px solid rgba(26,37,64,0.5)"}}>
                <div style={{width:"20px",height:"20px",borderRadius:"50%",background:"linear-gradient(135deg,#00D4AA,#0066FF)"}} />
                <span style={{fontSize:"13px",color:"#94a3b8"}}>{w}</span>
                <span className="badge-cyan" style={{marginLeft:"auto",fontSize:"9px"}}>Aptos</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
