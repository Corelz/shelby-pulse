import AppShell from "@/components/layout/AppShell";
import { mockStorageTrends, mockPerformanceMetrics, mockEcosystemStats } from "@/data/mockData";

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics">
      <div style={{marginBottom:"24px"}}>
        <h2 style={{fontSize:"24px",fontWeight:700,color:"white",margin:"0 0 4px"}}>Network Analytics</h2>
        <p style={{fontSize:"14px",color:"#64748b",margin:0}}>Deep-dive into storage trends and ecosystem performance.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"16px",marginBottom:"24px"}}>
        {[{label:"Total Transactions",value:"8.4M",desc:"On-chain storage"},{label:"Avg Blob Size",value:"2.3 GB",desc:"Average upload"},{label:"SDK Downloads",value:"42,100",desc:"Monthly NPM"},{label:"GitHub Stars",value:"1,284",desc:"All repos"}].map((s) => (
          <div key={s.label} className="glass-panel" style={{padding:"20px"}}>
            <p style={{fontSize:"24px",fontWeight:700,color:"white",margin:"0 0 4px"}}>{s.value}</p>
            <p style={{fontSize:"13px",fontWeight:600,color:"#94a3b8",margin:"0 0 2px"}}>{s.label}</p>
            <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:0}}>{s.desc}</p>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"24px"}}>
        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 4px"}}>Storage Trends</p>
          <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:"0 0 20px"}}>Weekly allocation vs usage (TB)</p>
          <div style={{display:"flex",alignItems:"flex-end",gap:"12px",height:"140px"}}>
            {mockStorageTrends.map((d, i) => (
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                <div style={{width:"100%",display:"flex",gap:"2px",alignItems:"flex-end",height:"120px"}}>
                  <div style={{flex:1,background:"rgba(0,229,255,0.2)",borderRadius:"2px",height:}} />
                  <div style={{flex:1,background:"#00E5FF",borderRadius:"2px",height:}} />
                </div>
                <span style={{fontSize:"9px",fontFamily:"monospace",color:"#475569"}}>{d.date.replace("Week ","W")}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{padding:"20px"}}>
          <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 4px"}}>Growth Rate</p>
          <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",margin:"0 0 20px"}}>Week-over-week % growth</p>
          <div style={{display:"flex",alignItems:"flex-end",gap:"12px",height:"140px"}}>
            {mockStorageTrends.map((d, i) => (
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                <div style={{width:"100%",background:"linear-gradient(180deg,#34d399,rgba(52,211,153,0.3))",borderRadius:"2px 2px 0 0",height:,minHeight:"4px"}} />
                <span style={{fontSize:"9px",fontFamily:"monospace",color:"#475569"}}>{d.date.replace("Week ","W")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{padding:"20px"}}>
        <p style={{fontSize:"16px",fontWeight:600,color:"white",margin:"0 0 16px"}}>Performance Insights</p>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{borderBottom:"1px solid #1A2540"}}>
              {["Metric","Current","Benchmark","Status"].map(h => (
                <th key={h} style={{textAlign:h==="Current"||h==="Benchmark"||h==="Status"?"right":"left",fontSize:"11px",fontFamily:"monospace",color:"#475569",textTransform:"uppercase",padding:"8px 16px 8px 0",letterSpacing:"0.1em"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockPerformanceMetrics.map((m) => (
              <tr key={m.id} style={{borderBottom:"1px solid rgba(26,37,64,0.5)"}}>
                <td style={{padding:"12px 16px 12px 0",fontSize:"14px",color:"#cbd5e1"}}>{m.label}</td>
                <td style={{padding:"12px 16px 12px 0",textAlign:"right",fontFamily:"monospace",fontSize:"13px",color:"white"}}>{m.value}{m.unit}</td>
                <td style={{padding:"12px 16px 12px 0",textAlign:"right",fontFamily:"monospace",fontSize:"13px",color:"#475569"}}>{m.benchmark}{m.unit}</td>
                <td style={{padding:"12px 0",textAlign:"right"}}>
                  <span style={{fontSize:"10px",padding:"2px 8px",borderRadius:"6px",background:"rgba(52,211,153,0.1)",color:"#34d399",border:"1px solid rgba(52,211,153,0.2)"}}>{m.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
