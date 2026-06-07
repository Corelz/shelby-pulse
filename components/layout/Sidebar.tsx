"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BarChart3, Droplets, BookOpen, Zap, Activity } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/faucet", label: "Faucet Tools", icon: Droplets, badge: "Testnet" },
  { href: "/resources", label: "Resources", icon: BookOpen },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{position:"fixed",left:0,top:0,height:"100vh",width:"240px",display:"flex",flexDirection:"column",background:"rgba(13,18,32,0.95)",borderRight:"1px solid #1A2540",zIndex:30}}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",padding:"20px",borderBottom:"1px solid #1A2540"}}>
        <div style={{width:"32px",height:"32px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"8px",background:"rgba(0,229,255,0.15)",border:"1px solid rgba(0,229,255,0.3)"}}>
          <Zap size={16} color="#00E5FF" />
        </div>
        <div>
          <p style={{fontWeight:700,color:"white",fontSize:"14px",margin:0}}>Shelby Pulse</p>
          <p style={{fontFamily:"monospace",fontSize:"10px",color:"rgba(0,229,255,0.7)",margin:0}}>v0.1.0 testnet</p>
        </div>
      </div>

      <div style={{padding:"12px 16px",borderBottom:"1px solid #1A2540"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",padding:"8px 12px",borderRadius:"8px",background:"rgba(52,211,153,0.05)",border:"1px solid rgba(52,211,153,0.15)"}}>
          <span style={{width:"8px",height:"8px",borderRadius:"50%",background:"#34d399",display:"inline-block"}} />
          <span style={{fontSize:"12px",fontFamily:"monospace",color:"#34d399"}}>Network Healthy</span>
          <span style={{marginLeft:"auto",fontSize:"10px",fontFamily:"monospace",color:"#475569"}}>99.94%</span>
        </div>
      </div>

      <nav style={{flex:1,padding:"16px 12px",overflowY:"auto"}}>
        <p style={{fontSize:"11px",fontFamily:"monospace",color:"#475569",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:"12px",paddingLeft:"8px"}}>Navigation</p>
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} style={{textDecoration:"none"}}>
              <div className={active ? "nav-item-active" : "nav-item"} style={{marginBottom:"4px"}}>
                <Icon size={16} />
                <span style={{flex:1}}>{label}</span>
                {badge && <span className="badge-cyan">{badge}</span>}
              </div>
            </Link>
          );
        })}
      </nav>

      <div style={{padding:"16px",borderTop:"1px solid #1A2540"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"12px"}}>
          <Activity size={14} color="#00E5FF" />
          <span style={{fontSize:"12px",fontFamily:"monospace",color:"#475569"}}>Live · Testnet</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px",padding:"8px 12px",borderRadius:"8px",background:"rgba(0,0,0,0.3)",border:"1px solid #1A2540"}}>
          <div style={{width:"20px",height:"20px",borderRadius:"50%",background:"linear-gradient(135deg, #00D4AA, #0066FF)"}} />
          <div>
            <p style={{fontSize:"10px",fontFamily:"monospace",color:"#475569",margin:0}}>Powered by</p>
            <p style={{fontSize:"12px",fontWeight:600,color:"white",margin:0}}>Aptos Network</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
