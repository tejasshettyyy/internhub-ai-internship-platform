import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
export default function AppShell({title,children}:{title:string;children:React.ReactNode}){return <div className="app-shell"><Sidebar/><main className="main-area"><Topbar title={title}/><div className="page-content">{children}</div></main></div>}
