"use client";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AppShell({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div style={{display:"flex",minHeight:"100vh"}}>
      <Sidebar />
      <div style={{flex:1,marginLeft:"240px",display:"flex",flexDirection:"column",minHeight:"100vh"}}>
        <Navbar title={title} />
        <main style={{flex:1,padding:"24px"}}>
          {children}
        </main>
        <footer style={{padding:"12px 24px",borderTop:"1px solid #1A2540",textAlign:"center"}}>
          <p style={{fontSize:"11px",fontFamily:"monospace",color:"#334155",margin:0}}>
            Shelby Pulse · Powered by Shelby Protocol on Aptos · Testnet
          </p>
        </footer>
      </div>
    </div>
  );
}
