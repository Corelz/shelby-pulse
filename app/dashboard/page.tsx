import AppShell from "@/components/layout/AppShell";
import { mockMetricCards, mockActivityFeed, mockNetworkNodes, mockStorageData, mockUploadActivity } from "@/data/mockData";
import { Database, Upload, Code2, TrendingUp, ArrowUpRight } from "lucide-react";

const iconMap: Record<string, any> = { Database, Upload, Code2, TrendingUp };

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div style={{marginBottom:"24px"}}>
        <h2 style={{fontSize:"24px",fontWeight:700,color:"white",margin:"0 0 4px"}}>Ecosystem Overview</h2>
        <p style={{fontSize:"14px",color:"#64748b",margin:0}}>Real-time metrics from the Shelby decentralized storage network.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"16px",marginBottom:"24px"}}>
        {mockMetricCards.map((card) => {
          const Icon = iconMap[card.icon] || Database;
          return (
            <div key={card.id} className="metric-card">
              <div style={{display:"flex",alignItems:"start",justifyContent:"space-between",marginBottom:"16px"}}>
                <div style={{width:"36px",height:"36px",borderRadius:"8px",background:"rgba(0,229,255,0.1)",border:"1px solid rgba(0,229,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Icon size={16} color="#00E5FF" />
                </div>
                <div style={{display:"flex",alignItems:"center",gap:"4px",padding:"4px 8px",borderRadius:"6px",background:"rgba(52,211,153,0.1)",border:"1px solid rgba(52,211,153,0.2)"}}>
                  <ArrowUpRight size={12} color="#34d399" />
                  <span style={{fontSize:"11px",fontFamily:"monospace",color:"#34d399"}}>{card.change}%</span>
                </div>
              </div>
              <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",textTransform:"uppercase",letterSpacing:"0.1em",margin:"0 0 4px"}}>{card.label}</p>
              <div style={{display:"flex",alignItems:"baseline",gap:"4px"}}>
                <span style={{fontSize:"28px",fontWeight:700,color:"white"}}>{card.value}</span>
                {card.unit && <span style={{fontSize:"14px",color:"#00E5FF",fontFamily:"monospace"}}>{card.unit}</span>}
              </div>
              <p style={{fontSize:"11px",fontFamily:"monospace",color:"#334155",margin:"4px 0 0"}}>{card.changeLabel}</p>
            </div>
          );
        })}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"24px"}}>
        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 4px"}}>Storage Growth</p>
          <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:"0 0 20px"}}>Total stored data (TB)</p>
          <div style={{display:"flex",alignItems:"flex-end",gap:"8px",height:"120px"}}>
            {mockStorageData.map((d, i) => (
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                <div style={{width:"100%",background:"linear-gradient(180deg,#00E5FF,rgba(0,229,255,0.3))",borderRadius:"3px 3px 0 0",height:,minHeight:"4px"}} />
                <span style={{fontSize:"9px",fontFamily:"monospace",color:"#475569"}}>{d.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 4px"}}>Upload Activity</p>
          <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:"0 0 20px"}}>Daily operations</p>
          <div style={{display:"flex",alignItems:"flex-end",gap:"6px",height:"120px"}}>
            {mockUploadActivity.map((d, i) => (
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                <div style={{width:"100%",background:"#00E5FF",borderRadius:"2px",height:,minHeight:"2px"}} />
                <span style={{fontSize:"9px",fontFamily:"monospace",color:"#475569"}}>{d.date.split(" ")[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"16px"}}>
        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Recent Activity</p>
          {mockActivityFeed.map((event) => (
            <div key={event.id} style={{display:"flex",alignItems:"center",gap:"12px",padding:"10px 12px",borderRadius:"8px",marginBottom:"4px"}}>
              <div style={{width:"28px",height:"28px",borderRadius:"6px",background:"rgba(0,229,255,0.1)",border:"1px solid rgba(0,229,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Upload size={12} color="#00E5FF" />
              </div>
              <div style={{flex:1}}>
                <p style={{fontSize:"13px",color:"#cbd5e1",margin:0}}>{event.description}</p>
                <p style={{fontSize:"10px",fontFamily:"monospace",color:"#475569",margin:0}}>{event.address}{event.size && }</p>
              </div>
              <span style={{fontSize:"10px",fontFamily:"monospace",color:"#334155"}}>{event.timestamp}</span>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Network Nodes</p>
          {mockNetworkNodes.map((node) => (
            <div key={node.id} style={{padding:"10px 12px",borderRadius:"8px",background:"rgba(0,0,0,0.2)",border:"1px solid rgba(26,37,64,0.5)",marginBottom:"8px"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"6px"}}>
                <p style={{fontSize:"12px",fontWeight:600,color:"white",margin:0}}>{node.region}</p>
                <span style={{fontSize:"10px",padding:"2px 6px",borderRadius:"4px",background:node.status==="online"?"rgba(52,211,153,0.1)":"rgba(251,191,36,0.1)",color:node.status==="online"?"#34d399":"#fbbf24"}}>{node.status}</span>
              </div>
              <div style={{height:"4px",background:"rgba(0,0,0,0.4)",borderRadius:"2px",overflow:"hidden"}}>
                <div style={{height:"100%",width:,background:"linear-gradient(90deg,#00E5FF,#00BFA5)"}} />
              </div>
              <p style={{fontSize:"10px",fontFamily:"monospace",color:"#475569",margin:"4px 0 0"}}>{node.latency}ms latency</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
