"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Eye, Zap, Sun, Star, ChevronDown, ChevronUp, Sparkles, Clock, Calendar, Compass, Layers, Brain, RotateCcw, HelpCircle, BookOpen, Trophy } from "lucide-react";
import { CC, FF, TH, confColors, confLabels, confDesc, runConvergence, ConfBadge, ThemeTag, SystemPill, SYSTEM_LIST } from "./lib/shared";

function YearInsight({data:y,isOpen,onToggle}){
  const top=y.themeCounts[0];
  return(<div style={{background:isOpen?CC.bgH:CC.bgC,borderRadius:20,overflow:"hidden",border:`1px solid ${isOpen?`${confColors[y.confidence]}25`:CC.border}`,marginBottom:8}}>
    <div onClick={onToggle} style={{padding:"18px 24px",cursor:"pointer",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
      <div style={{minWidth:85}}><div style={{fontFamily:FF.m,fontSize:22,fontWeight:700,color:CC.txt}}>{y.yr}</div><div style={{fontFamily:FF.b,fontSize:14,color:CC.ts}}>Age {y.age}</div></div>
      <ConfBadge confidence={y.confidence}/>
      <div style={{flex:1,minWidth:160}}>{top&&<div style={{fontFamily:FF.d,fontSize:17,color:CC.txt,fontWeight:600}}>{top.theme.emoji} {top.theme.label}</div>}{top&&<div style={{fontFamily:FF.b,fontSize:13,color:CC.ts,marginTop:2}}>{top.count} of 6 systems</div>}</div>
      {y.isCurrent&&<span style={{fontSize:12,fontFamily:FF.m,color:CC.gold,padding:"5px 14px",background:`${CC.gold}10`,border:`1px solid ${CC.gold}30`,borderRadius:20,fontWeight:600}}>★ NOW</span>}
      <div style={{color:CC.tm}}>{isOpen?<ChevronUp size={22}/>:<ChevronDown size={22}/>}</div>
    </div>
    {isOpen&&(<div style={{padding:"4px 24px 28px",borderTop:`1px solid ${CC.border}`}}>
      <div style={{marginTop:20,marginBottom:24}}>
        <div style={{fontFamily:FF.m,fontSize:11,color:confColors[y.confidence],letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:12,display:"flex",alignItems:"center",gap:8}}><Layers size={14}/> Convergence Analysis</div>
        {y.strong.length>0&&(<>{y.strong.map(t=><ThemeTag key={t.theme.id} theme={t.theme} count={t.count} total={6}/>)}</>)}
        {y.notable.length>0&&(<div style={{marginTop:10}}>{y.notable.map(t=><ThemeTag key={t.theme.id} theme={t.theme} count={t.count} total={6}/>)}</div>)}
      </div>
      <div style={{padding:22,borderRadius:16,background:`${confColors[y.confidence]}06`,border:`1px solid ${confColors[y.confidence]}15`,marginBottom:24}}>
        <div style={{fontFamily:FF.d,fontSize:18,color:CC.txt,fontWeight:600,marginBottom:10}}>{y.isPast?"What Likely Happened":y.isFuture?"What To Expect":"What's Happening Now"}</div>
        <div style={{fontFamily:FF.b,fontSize:16,color:CC.ts,lineHeight:1.85}}>
          {y.strong.length>0?<>{y.strong.map((t,i)=><span key={i}><strong style={{color:t.theme.color}}>{t.theme.label}</strong>{i<y.strong.length-1?" and ":""}</span>)} — identified by {y.strong[0].count} independent traditions. {y.strong[0].theme.desc}</>
          :y.notable.length>0?<>Two systems see <strong style={{color:y.notable[0].theme.color}}>{y.notable[0].theme.label}</strong>. {y.notable[0].theme.desc}</>
          :"Multiple energies at play — a complex, multi-layered year."}
        </div>
      </div>
      <div style={{fontFamily:FF.m,fontSize:11,color:CC.ts,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:12,display:"flex",alignItems:"center",gap:8}}><BookOpen size={14}/> Each System's Reading</div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {y.systemResults.filter(sr=>sr.note).map(sr=>(<div key={sr.systemId} style={{padding:"16px 20px",borderRadius:14,background:CC.bgC,border:`1px solid ${sr.systemColor}12`}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><span style={{fontSize:16}}>{sr.systemIcon}</span><span style={{fontFamily:FF.m,fontSize:12,color:sr.systemColor,fontWeight:600}}>{sr.systemName}</span><div style={{display:"flex",gap:4,marginLeft:"auto"}}>{sr.themes.slice(0,3).map(t=><span key={t.id} style={{fontSize:14}} title={t.label}>{t.emoji}</span>)}</div></div>
          <div style={{fontFamily:FF.b,fontSize:14,color:CC.ts,lineHeight:1.75}}>{sr.note}</div>
        </div>))}
      </div>
    </div>)}
  </div>);
}

function InputScreen({onSubmit}){
  const[name,setName]=useState("");const[date,setDate]=useState("");
  const ok=name.trim().length>0&&date.length>0;
  return(<div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:CC.bg,padding:28}}>
    <div style={{textAlign:"center",maxWidth:540,width:"100%"}}>
      <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:24,flexWrap:"wrap"}}>{SYSTEM_LIST.map((s,i)=>(<span key={i} style={{fontSize:20,width:40,height:40,display:"inline-flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",background:`${s.color}10`,border:`1px solid ${s.color}25`}} title={s.name}>{s.icon}</span>))}</div>
      <h1 style={{fontFamily:FF.d,fontSize:44,fontWeight:700,color:CC.txt,margin:"0 0 8px"}}>Life Outlook</h1>
      <p style={{fontFamily:FF.m,fontSize:11,color:CC.ts,letterSpacing:"0.2em",textTransform:"uppercase",margin:"0 0 6px"}}>Multi-System Convergence Engine</p>
      <p style={{fontFamily:FF.b,fontSize:18,maxWidth:460,margin:"0 auto 12px",color:CC.ts,lineHeight:1.75}}>Six ancient traditions analyze your life independently. Where they agree, the signal is strongest.</p>
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:6,marginBottom:32}}>{SYSTEM_LIST.map((s,i)=><SystemPill key={i} icon={s.icon} name={s.name} color={s.color}/>)}</div>
      <div style={{display:"flex",flexDirection:"column",gap:20,marginBottom:32,textAlign:"left"}}>
        <div><label style={{fontFamily:FF.b,fontSize:16,color:CC.txt,display:"block",marginBottom:8,fontWeight:500}}>Your Full Name</label><input type="text" placeholder="e.g. Hitesh Sharma" value={name} onChange={e=>setName(e.target.value)} style={{width:"100%",padding:"18px 22px",borderRadius:14,background:CC.bgC,border:`1.5px solid ${CC.borderL}`,color:CC.txt,fontSize:19,fontFamily:FF.b,outline:"none",boxSizing:"border-box"}}/><span style={{fontSize:13,color:CC.tm,fontFamily:FF.b,marginTop:4,display:"block"}}>Used by 4 numerology systems</span></div>
        <div><label style={{fontFamily:FF.b,fontSize:16,color:CC.txt,display:"block",marginBottom:8,fontWeight:500}}>Date of Birth</label><input type="date" value={date} onChange={e=>setDate(e.target.value)} style={{width:"100%",padding:"18px 22px",borderRadius:14,background:CC.bgC,border:`1.5px solid ${CC.borderL}`,color:CC.txt,fontSize:19,fontFamily:FF.b,outline:"none",boxSizing:"border-box",colorScheme:"dark"}}/><span style={{fontSize:13,color:CC.tm,fontFamily:FF.b,marginTop:4,display:"block"}}>Used by all 6 systems</span></div>
      </div>
      <button onClick={()=>ok&&onSubmit(name.trim(),date)} disabled={!ok} style={{width:"100%",padding:"20px",borderRadius:16,border:"none",background:ok?`linear-gradient(135deg,${CC.uv},#6d28d9)`:CC.bgC,color:ok?CC.w:CC.tm,fontSize:18,fontWeight:600,fontFamily:FF.b,cursor:ok?"pointer":"not-allowed",boxShadow:ok?`0 6px 30px ${CC.uv}30`:"none"}}>Run All 6 Systems</button>
      <div style={{marginTop:28,display:"flex",flexDirection:"column",gap:12,alignItems:"center"}}>
        <Link href="/methodology" style={{fontFamily:FF.b,fontSize:15,color:CC.uvB,display:"inline-flex",alignItems:"center",gap:6}}><BookOpen size={16}/> Read the Full Methodology →</Link>
        <Link href="/validation" style={{fontFamily:FF.b,fontSize:15,color:CC.green,display:"inline-flex",alignItems:"center",gap:6}}><Trophy size={16}/> See Accuracy Results — 50 Famous People Tested →</Link>
      </div>
    </div>
  </div>);
}

function Dashboard({name,birthdate,onReset}){
  const result=useMemo(()=>runConvergence(birthdate,name),[birthdate,name]);
  const[expanded,setExpanded]=useState(null);const[tab,setTab]=useState("overview");
  const cur=result.years.find(y=>y.isCurrent);
  const pastHigh=result.years.filter(y=>y.isPast&&y.confidence!=="low").sort((a,b)=>b.maxAgreement-a.maxAgreement).slice(0,8);
  const peakFut=result.years.filter(y=>y.isFuture).sort((a,b)=>b.maxAgreement-a.maxAgreement)[0];
  const tabs=[{key:"overview",label:"Overview",icon:Eye},{key:"past",label:"Past",icon:Clock},{key:"future",label:"Future",icon:Compass},{key:"timeline",label:"All Years",icon:Calendar}];
  return(<div style={{minHeight:"100vh",background:CC.bg,color:CC.txt}}>
    <div style={{padding:"14px 24px",borderBottom:`1px solid ${CC.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,position:"sticky",top:0,zIndex:100,background:`${CC.bg}ee`,backdropFilter:"blur(16px)"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}><Layers size={20} color={CC.uv}/><span style={{fontFamily:FF.d,fontSize:20,fontWeight:700}}>Life Outlook</span></div>
      <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
        <span style={{fontFamily:FF.b,fontSize:15,color:CC.ts}}>{name}</span>
        <Link href="/methodology" style={{background:"none",border:`1px solid ${CC.borderL}`,borderRadius:8,padding:"6px 14px",display:"flex",alignItems:"center",gap:5,color:CC.ts,fontSize:13,fontFamily:FF.b,textDecoration:"none"}}><BookOpen size={14}/> Methodology</Link>
        <Link href="/validation" style={{background:"none",border:`1px solid ${CC.green}30`,borderRadius:8,padding:"6px 14px",display:"flex",alignItems:"center",gap:5,color:CC.green,fontSize:13,fontFamily:FF.b,textDecoration:"none"}}><Trophy size={14}/> Proof</Link>
        <button onClick={onReset} style={{background:"none",border:`1px solid ${CC.borderL}`,borderRadius:8,padding:"6px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:5,color:CC.ts,fontSize:13,fontFamily:FF.b}}><RotateCcw size={14}/>New</button>
      </div>
    </div>
    <div style={{padding:"12px 24px",borderBottom:`1px solid ${CC.border}`,display:"flex",gap:4,overflowX:"auto"}}>{tabs.map(t=>(<button key={t.key} onClick={()=>setTab(t.key)} style={{display:"flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:12,border:`1px solid ${tab===t.key?CC.uv:CC.td}30`,cursor:"pointer",background:tab===t.key?`${CC.uv}12`:CC.bgC,color:tab===t.key?CC.uvB:CC.ts,fontSize:14,fontFamily:FF.b,fontWeight:500,whiteSpace:"nowrap"}}><t.icon size={15}/>{t.label}</button>))}</div>
    <div style={{maxWidth:960,margin:"0 auto",padding:"32px 20px"}}>
      {tab==="overview"&&(<>
        <div style={{background:CC.bgC,borderRadius:22,padding:32,border:`1px solid ${CC.border}`,marginBottom:28}}>
          <div style={{fontFamily:FF.m,fontSize:11,color:CC.uvB,letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:6}}><Brain size={16}/> Your Cosmic DNA — All 6 Systems</div>
          <h2 style={{fontFamily:FF.d,fontSize:26,fontWeight:700,color:CC.txt,marginBottom:6}}>Numbers, Signs & Signatures</h2>
          <p style={{fontFamily:FF.b,fontSize:16,lineHeight:1.75,color:CC.ts,marginBottom:22}}>Each system calculated these independently.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>{result.systems.map(sys=>(<div key={sys.id} style={{padding:20,borderRadius:16,background:CC.bgA,border:`1px solid ${sys.color}15`}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}><span style={{fontSize:20}}>{sys.icon}</span><span style={{fontFamily:FF.m,fontSize:12,color:sys.color,fontWeight:600}}>{sys.name}</span></div><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{Object.entries(sys.numbers).map(([k,v])=>(<div key={k} style={{padding:"8px 12px",borderRadius:10,background:`${sys.color}08`,border:`1px solid ${sys.color}12`,flex:"1 1 100px",minWidth:100}}><div style={{fontFamily:FF.m,fontSize:9,color:CC.tm,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4}}>{k.replace(/([A-Z])/g,' $1').trim()}</div><div style={{fontFamily:FF.m,fontSize:18,fontWeight:700,color:sys.color}}>{v}</div></div>))}</div></div>))}</div>
        </div>
        {cur&&(<div style={{background:`linear-gradient(160deg,${CC.bgC},${confColors[cur.confidence]}06)`,borderRadius:22,padding:32,border:`1px solid ${confColors[cur.confidence]}20`,marginBottom:28}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><Star size={16} color={CC.gold}/><span style={{fontFamily:FF.m,fontSize:11,color:CC.gold,letterSpacing:"0.14em",textTransform:"uppercase"}}>This Year — {cur.yr} (Age {cur.age})</span></div>
          <div style={{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap",marginBottom:16}}><h2 style={{fontFamily:FF.d,fontSize:28,fontWeight:700,color:CC.txt,margin:0}}>{cur.themeCounts[0]?.theme.emoji} {cur.themeCounts[0]?.theme.label}</h2><ConfBadge confidence={cur.confidence} size="lg"/></div>
          <div style={{fontFamily:FF.b,fontSize:17,lineHeight:1.85,color:CC.ts,marginBottom:20}}>{cur.strong.length>0?<>{cur.strong[0].count} of 6 systems identify <strong style={{color:cur.strong[0].theme.color}}>{cur.strong[0].theme.label}</strong>. {cur.strong[0].theme.desc}</>:"Multiple energies at play."}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>{cur.themeCounts.slice(0,5).map(t=><ThemeTag key={t.theme.id} theme={t.theme} count={t.count} total={6}/>)}</div>
        </div>)}
        {peakFut&&(<div style={{background:CC.bgC,borderRadius:22,padding:32,border:`1px solid ${CC.uv}15`,marginBottom:28}}>
          <div style={{fontFamily:FF.m,fontSize:11,color:CC.uvB,letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:6}}><Compass size={16}/> Strongest Future Signal</div>
          <h2 style={{fontFamily:FF.d,fontSize:24,fontWeight:700,color:CC.txt,marginBottom:6}}>{peakFut.yr} (Age {peakFut.age}) — {peakFut.themeCounts[0]?.theme.emoji} {peakFut.themeCounts[0]?.theme.label}</h2>
          <ConfBadge confidence={peakFut.confidence} size="lg"/>
          <p style={{fontFamily:FF.b,fontSize:16,lineHeight:1.85,color:CC.ts,marginTop:14}}>{peakFut.maxAgreement} of 6 traditions point to <strong style={{color:peakFut.themeCounts[0]?.theme.color}}>{peakFut.themeCounts[0]?.theme.label}</strong>. {peakFut.themeCounts[0]?.theme.desc}</p>
        </div>)}
        <div style={{background:CC.bgC,borderRadius:22,padding:28,border:`1px solid ${CC.border}`,marginBottom:28}}>
          <div style={{fontFamily:FF.m,fontSize:11,color:CC.ts,letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:6}}><HelpCircle size={16}/> How It Works</div>
          <p style={{fontFamily:FF.b,fontSize:17,lineHeight:1.85,color:CC.ts,marginBottom:16}}>When <strong style={{color:CC.txt}}>3+ independent ancient traditions</strong> point to the same energy for the same year, that's a signal worth attention.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10}}>{Object.entries(confColors).map(([k,c])=>(<div key={k} style={{padding:"14px 16px",borderRadius:12,background:`${c}08`,border:`1px solid ${c}15`}}><div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{width:10,height:10,borderRadius:"50%",background:c}}/><span style={{fontFamily:FF.m,fontSize:12,color:c,fontWeight:600}}>{confLabels[k]}</span></div><div style={{fontFamily:FF.b,fontSize:13,color:CC.ts,lineHeight:1.5}}>{confDesc[k]}</div></div>))}</div>
          <div style={{marginTop:20,display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center"}}>
            <Link href="/methodology" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"12px 24px",borderRadius:12,background:`${CC.uv}12`,border:`1px solid ${CC.uv}30`,color:CC.uvB,fontSize:15,fontFamily:FF.b,textDecoration:"none"}}><BookOpen size={16}/> Full Methodology →</Link>
            <Link href="/validation" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"12px 24px",borderRadius:12,background:`${CC.green}12`,border:`1px solid ${CC.green}30`,color:CC.green,fontSize:15,fontFamily:FF.b,textDecoration:"none"}}><Trophy size={16}/> Accuracy: 50 Famous People Tested →</Link>
          </div>
        </div>
      </>)}
      {tab==="past"&&(<><div style={{marginBottom:20}}><h2 style={{fontFamily:FF.d,fontSize:28,fontWeight:700,color:CC.txt,marginBottom:6}}>Your Past — Where Systems Aligned</h2><p style={{fontFamily:FF.b,fontSize:17,lineHeight:1.75,color:CC.ts}}>Years where multiple traditions agree. Check against your memory.</p></div>{pastHigh.map(y=><YearInsight key={y.yr} data={y} isOpen={expanded===y.yr} onToggle={()=>setExpanded(expanded===y.yr?null:y.yr)}/>)}</>)}
      {tab==="future"&&(<><div style={{marginBottom:20}}><h2 style={{fontFamily:FF.d,fontSize:28,fontWeight:700,color:CC.txt,marginBottom:6}}>Your Next 10 Years</h2><p style={{fontFamily:FF.b,fontSize:17,lineHeight:1.75,color:CC.ts}}>Ranked by convergence strength.</p></div>{result.years.filter(y=>y.isFuture).sort((a,b)=>b.maxAgreement-a.maxAgreement).map(y=><YearInsight key={y.yr} data={y} isOpen={expanded===y.yr} onToggle={()=>setExpanded(expanded===y.yr?null:y.yr)}/>)}</>)}
      {tab==="timeline"&&(<><div style={{marginBottom:20}}><h2 style={{fontFamily:FF.d,fontSize:28,fontWeight:700,color:CC.txt,marginBottom:6}}>Complete Timeline</h2><p style={{fontFamily:FF.b,fontSize:17,lineHeight:1.75,color:CC.ts}}>Every year, all 6 systems.</p></div><div style={{maxHeight:700,overflowY:"auto",borderRadius:18,scrollbarWidth:"thin",scrollbarColor:`${CC.td} ${CC.bg}`}}>{result.years.map(y=><YearInsight key={y.yr} data={y} isOpen={expanded===y.yr} onToggle={()=>setExpanded(expanded===y.yr?null:y.yr)}/>)}</div></>)}
      <div style={{marginTop:48,paddingTop:28,borderTop:`1px solid ${CC.border}`,textAlign:"center"}}>
        <p style={{fontFamily:FF.b,fontSize:15,color:CC.td,fontStyle:"italic",lineHeight:1.8,maxWidth:520,margin:"0 auto 20px"}}>"When independent systems built across centuries arrive at the same conclusion — that is convergence."</p>
        <div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}>{result.systems.map(s=><SystemPill key={s.id} icon={s.icon} name={s.name} color={s.color}/>)}</div>
      </div>
    </div>
  </div>);
}

export default function HomePage(){
  const[state,setState]=useState({p:"input",name:"",bd:""});
  return state.p==="input"?<InputScreen onSubmit={(n,d)=>setState({p:"d",name:n,bd:d})}/>:<Dashboard name={state.name} birthdate={state.bd} onReset={()=>setState({p:"input",name:"",bd:""})}/>;
}
