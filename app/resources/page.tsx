import AppShell from "@/components/layout/AppShell";
import { mockResources } from "@/data/mockData";
import { Globe, BookOpen, Twitter, Github, Code2, Search, Rocket, ExternalLink } from "lucide-react";

const iconMap: Record<string, any> = { Globe, BookOpen, Twitter, Github, Code2, Search, Rocket };

export default function ResourcesPage() {
  return (
    <AppShell title="Resources">
      <div style={{marginBottom:"24px"}}>
        <h2 style={{fontSize:"24px",fontWeight:700,color:"white",margin:"0 0 4px"}}>Builder Resources</h2>
        <p style={{fontSize:"14px",color:"#64748b",margin:0}}>Everything you need to build on the Shelby decentralized storage network.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px",marginBottom:"32px"}}>
        {mockResources.map((r) => {
          const Icon = iconMap[r.icon] || Globe;
          return (
            <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
              <div className="glass-panel" style={{padding:"20px",cursor:"pointer",transition:"all 0.3s",display:"flex",alignItems:"start",gap:"12px"}}>
                <div style={{width:"36px",height:"36px",borderRadius:"8px",background:"rgba(0,229,255,0.1)",border:"1px solid rgba(0,229,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Icon size={16} color="#00E5FF" />
                </div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"}}>
                    <p style={{fontSize:"14px",fontWeight:600,color:"white",margin:0}}>{r.title}</p>
                    {r.badge && <span className="badge-cyan" style={{fontSize:"9px"}}>{r.badge}</span>}
                  </div>
                  <p style={{fontSize:"12px",color:"#64748b",margin:0,lineHeight:1.5}}>{r.description}</p>
                </div>
                <ExternalLink size={14} color="#334155" style={{flexShrink:0,marginTop:"2px"}} />
              </div>
            </a>
          );
        })}
      </div>

      <div className="glass-panel" style={{padding:"24px",borderColor:"rgba(0,229,255,0.2)",background:"linear-gradient(135deg,rgba(0,229,255,0.05),transparent)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"16px"}}>
          <div>
            <p style={{fontSize:"20px",fontWeight:700,color:"white",margin:"0 0 8px"}}>Ready to Build?</p>
            <p style={{fontSize:"14px",color:"#64748b",margin:0}}>Apply for early access to the Shelby testnet and start building the future of decentralized storage.</p>
          </div>
          <div style={{display:"flex",gap:"12px"}}>
            <a href="https://developers.shelby.xyz" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
              <button className="btn-primary"><Rocket size={16} /> Apply for Access</button>
            </a>
            <a href="https://docs.shelby.xyz" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
              <button className="btn-secondary"><BookOpen size={16} /> Read the Docs</button>
            </a>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
