"use client";
import { Bell, Search, ChevronDown } from "lucide-react";
export default function Topbar({title}:{title:string}){return <header className="topbar"><div><div className="eyebrow">STUDENT WORKSPACE</div><h1>{title}</h1></div><div className="topbar-actions"><label className="top-search"><Search size={16}/><input placeholder="Search anything..."/><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar small">TS</div><span>Tejas</span><ChevronDown size={15}/></div></div></header>}
