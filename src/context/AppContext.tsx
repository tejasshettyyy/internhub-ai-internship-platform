"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Application, ApplicationStatus, Internship } from "@/types";
import { seedInternships } from "@/lib/data";

type AppContextValue = {
 internships: Internship[]; applications: Application[]; savedIds: string[];
 apply: (internship: Internship) => void; toggleSaved: (id: string) => void;
 updateStatus: (id: string, status: ApplicationStatus) => void;
 addInternship: (item: Internship) => void;
};
const AppContext = createContext<AppContextValue | null>(null);
const initialApps: Application[] = [
 {id:"a1",internshipId:"i1",role:"Frontend Engineering Intern",company:"Microsoft",appliedAt:"2026-12-12",status:"Shortlisted"},
 {id:"a2",internshipId:"i4",role:"Data Analyst Intern",company:"Swiggy",appliedAt:"2026-12-10",status:"Applied"},
 {id:"a3",internshipId:"i5",role:"Backend Developer Intern",company:"Zoho",appliedAt:"2026-12-05",status:"Interview"}
];
export function AppProvider({children}:{children:React.ReactNode}) {
 const [internships,setInternships] = useState(seedInternships);
 const [applications,setApplications] = useState(initialApps);
 const [savedIds,setSavedIds] = useState<string[]>(["i2"]);
 const [ready,setReady] = useState(false);
 useEffect(()=>{
  try { const raw=localStorage.getItem("internhub-state"); if(raw){const v=JSON.parse(raw); if(v.applications)setApplications(v.applications); if(v.savedIds)setSavedIds(v.savedIds); if(v.internships)setInternships(v.internships);} } catch {} setReady(true);
 },[]);
 useEffect(()=>{if(ready)localStorage.setItem("internhub-state",JSON.stringify({applications,savedIds,internships}));},[applications,savedIds,internships,ready]);
 const value=useMemo<AppContextValue>(()=>({internships,applications,savedIds,
  apply:(item)=>setApplications(old=>old.some(a=>a.internshipId===item.id)?old:[{id:crypto.randomUUID(),internshipId:item.id,role:item.role,company:item.company,appliedAt:new Date().toISOString().slice(0,10),status:"Applied"},...old]),
  toggleSaved:(id)=>setSavedIds(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]),
  updateStatus:(id,status)=>setApplications(old=>old.map(a=>a.id===id?{...a,status}:a)),
  addInternship:(item)=>setInternships(old=>[item,...old])
 }),[internships,applications,savedIds]);
 return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp(){const value=useContext(AppContext);if(!value)throw new Error("useApp must be used inside AppProvider");return value;}
