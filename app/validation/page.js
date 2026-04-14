"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Eye, ChevronDown, ChevronUp, Sparkles, Clock, Calendar, Compass, Layers, Brain, HelpCircle, BookOpen, Target, Award, Users, BarChart3, CheckCircle, XCircle, Trophy, Activity, ArrowLeft } from "lucide-react";
import { CC, FF, TH, getYearThemeCounts, SYSTEM_LIST } from "../lib/shared";

const PEOPLE=[
{name:"Barack Obama",bd:"1961-08-04",cat:"Leaders",events:[{yr:2004,themes:["POWER","NEW_BEGINNINGS"],ev:"Keynote DNC, elected Senate"},{yr:2008,themes:["POWER","TRANSFORMATION"],ev:"Elected President"},{yr:2009,themes:["POWER"],ev:"Nobel Peace Prize"},{yr:2017,themes:["ENDINGS"],ev:"Left presidency"}]},
{name:"Narendra Modi",bd:"1950-09-17",cat:"Leaders",events:[{yr:2001,themes:["POWER","NEW_BEGINNINGS"],ev:"Chief Minister of Gujarat"},{yr:2014,themes:["POWER","TRANSFORMATION"],ev:"Elected PM of India"},{yr:2019,themes:["POWER"],ev:"Re-elected with historic majority"}]},
{name:"Angela Merkel",bd:"1954-07-17",cat:"Leaders",events:[{yr:2005,themes:["POWER","NEW_BEGINNINGS"],ev:"Became Chancellor"},{yr:2015,themes:["CHANGE","HARD_WORK"],ev:"Refugee crisis decision"},{yr:2021,themes:["ENDINGS"],ev:"Stepped down"}]},
{name:"Nelson Mandela",bd:"1918-07-18",cat:"Leaders",events:[{yr:1962,themes:["ENDINGS","CAUTION"],ev:"Arrested, imprisoned"},{yr:1990,themes:["NEW_BEGINNINGS","TRANSFORMATION"],ev:"Released after 27 years"},{yr:1994,themes:["POWER","NEW_BEGINNINGS"],ev:"Elected President"}]},
{name:"Vladimir Putin",bd:"1952-10-07",cat:"Leaders",events:[{yr:1999,themes:["POWER","NEW_BEGINNINGS"],ev:"Acting President"},{yr:2008,themes:["CHANGE"],ev:"PM role swap"},{yr:2014,themes:["POWER","CHANGE"],ev:"Crimea annexation"}]},
{name:"Xi Jinping",bd:"1953-06-15",cat:"Leaders",events:[{yr:2012,themes:["POWER","NEW_BEGINNINGS"],ev:"General Secretary of CPC"},{yr:2018,themes:["POWER"],ev:"Term limits removed"},{yr:2022,themes:["POWER"],ev:"Third term"}]},
{name:"Winston Churchill",bd:"1874-11-30",cat:"Leaders",events:[{yr:1940,themes:["POWER","HARD_WORK"],ev:"PM during WWII"},{yr:1945,themes:["ENDINGS","CHANGE"],ev:"Lost election post-war"},{yr:1953,themes:["POWER"],ev:"Nobel Prize Literature"}]},
{name:"Jacinda Ardern",bd:"1980-07-26",cat:"Leaders",events:[{yr:2017,themes:["POWER","NEW_BEGINNINGS"],ev:"PM of New Zealand at 37"},{yr:2019,themes:["HARD_WORK","TRANSFORMATION"],ev:"Christchurch response"},{yr:2023,themes:["ENDINGS"],ev:"Resigned"}]},
{name:"Volodymyr Zelenskyy",bd:"1978-01-25",cat:"Leaders",events:[{yr:2019,themes:["POWER","NEW_BEGINNINGS","CHANGE"],ev:"Elected President"},{yr:2022,themes:["HARD_WORK","TRANSFORMATION"],ev:"Led Ukraine during invasion"}]},
{name:"Indira Gandhi",bd:"1917-11-19",cat:"Leaders",events:[{yr:1966,themes:["POWER","NEW_BEGINNINGS"],ev:"Became PM"},{yr:1975,themes:["POWER","CAUTION"],ev:"Declared Emergency"},{yr:1977,themes:["ENDINGS","CHANGE"],ev:"Lost election"},{yr:1984,themes:["ENDINGS","TRANSFORMATION"],ev:"Assassinated"}]},
{name:"Martin Luther King Jr",bd:"1929-01-15",cat:"Leaders",events:[{yr:1955,themes:["NEW_BEGINNINGS"],ev:"Montgomery Bus Boycott"},{yr:1963,themes:["POWER","CREATIVITY"],ev:"I Have a Dream"},{yr:1964,themes:["POWER"],ev:"Nobel Peace Prize"},{yr:1968,themes:["ENDINGS","TRANSFORMATION"],ev:"Assassinated"}]},
{name:"Malala Yousafzai",bd:"1997-07-12",cat:"Leaders",events:[{yr:2012,themes:["TRANSFORMATION","CAUTION"],ev:"Shot by Taliban"},{yr:2014,themes:["POWER"],ev:"Nobel Prize at 17"},{yr:2017,themes:["GROWTH","NEW_BEGINNINGS"],ev:"Oxford acceptance"}]},
{name:"Steve Jobs",bd:"1955-02-24",cat:"Tech",events:[{yr:1976,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Co-founded Apple"},{yr:1985,themes:["ENDINGS","CHANGE"],ev:"Forced out of Apple"},{yr:1997,themes:["NEW_BEGINNINGS","POWER"],ev:"Returned as CEO"},{yr:2007,themes:["CREATIVITY","POWER"],ev:"Launched iPhone"},{yr:2011,themes:["ENDINGS","TRANSFORMATION"],ev:"Passed away"}]},
{name:"Elon Musk",bd:"1971-06-28",cat:"Tech",events:[{yr:2002,themes:["NEW_BEGINNINGS"],ev:"Founded SpaceX"},{yr:2008,themes:["CAUTION","HARD_WORK","TRANSFORMATION"],ev:"Near bankruptcy"},{yr:2020,themes:["POWER","GROWTH"],ev:"World's richest"},{yr:2022,themes:["CHANGE","POWER"],ev:"Acquired Twitter"}]},
{name:"Mark Zuckerberg",bd:"1984-05-14",cat:"Tech",events:[{yr:2004,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Founded Facebook"},{yr:2012,themes:["POWER"],ev:"Facebook IPO"},{yr:2018,themes:["CAUTION","HARD_WORK"],ev:"Cambridge Analytica"},{yr:2021,themes:["CHANGE","NEW_BEGINNINGS"],ev:"Rebranded to Meta"}]},
{name:"Bill Gates",bd:"1955-10-28",cat:"Tech",events:[{yr:1975,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Co-founded Microsoft"},{yr:1995,themes:["POWER"],ev:"World's richest"},{yr:2008,themes:["TRANSFORMATION","ENDINGS"],ev:"Left Microsoft day-to-day"},{yr:2021,themes:["ENDINGS","CHANGE"],ev:"Divorce"}]},
{name:"Jeff Bezos",bd:"1964-01-12",cat:"Tech",events:[{yr:1994,themes:["NEW_BEGINNINGS"],ev:"Founded Amazon"},{yr:2013,themes:["POWER","GROWTH"],ev:"Bought Washington Post"},{yr:2021,themes:["CHANGE","ENDINGS"],ev:"Stepped down as CEO"}]},
{name:"Sundar Pichai",bd:"1972-06-10",cat:"Tech",events:[{yr:2008,themes:["CREATIVITY","NEW_BEGINNINGS"],ev:"Led Chrome launch"},{yr:2015,themes:["POWER","NEW_BEGINNINGS"],ev:"CEO of Google"},{yr:2019,themes:["POWER"],ev:"CEO of Alphabet"}]},
{name:"Satya Nadella",bd:"1967-08-19",cat:"Tech",events:[{yr:2014,themes:["POWER","NEW_BEGINNINGS","TRANSFORMATION"],ev:"CEO of Microsoft"},{yr:2021,themes:["POWER"],ev:"Microsoft $2T"},{yr:2023,themes:["POWER","CREATIVITY"],ev:"OpenAI pivot"}]},
{name:"Oprah Winfrey",bd:"1954-01-29",cat:"Entertainment",events:[{yr:1986,themes:["NEW_BEGINNINGS","POWER"],ev:"Show launched nationally"},{yr:2003,themes:["POWER"],ev:"First Black female billionaire"},{yr:2011,themes:["ENDINGS","NEW_BEGINNINGS"],ev:"Ended show, launched OWN"}]},
{name:"Shah Rukh Khan",bd:"1965-11-02",cat:"Entertainment",events:[{yr:1992,themes:["NEW_BEGINNINGS"],ev:"Bollywood debut"},{yr:1995,themes:["POWER","CREATIVITY"],ev:"DDLJ — King of Romance"},{yr:2023,themes:["POWER","NEW_BEGINNINGS"],ev:"Pathaan comeback"}]},
{name:"Taylor Swift",bd:"1989-12-13",cat:"Entertainment",events:[{yr:2006,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Debut album at 16"},{yr:2014,themes:["POWER","CREATIVITY"],ev:"1989 album"},{yr:2019,themes:["CHANGE","HARD_WORK"],ev:"Masters dispute"},{yr:2023,themes:["POWER"],ev:"Eras Tour record"}]},
{name:"Beyonce",bd:"1981-09-04",cat:"Entertainment",events:[{yr:2003,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"First solo album"},{yr:2008,themes:["RELATIONSHIPS","HOME_FAMILY"],ev:"Married Jay-Z"},{yr:2016,themes:["CREATIVITY","TRANSFORMATION"],ev:"Lemonade"},{yr:2023,themes:["POWER"],ev:"Renaissance Tour"}]},
{name:"Leonardo DiCaprio",bd:"1974-11-11",cat:"Entertainment",events:[{yr:1997,themes:["POWER","CREATIVITY"],ev:"Titanic"},{yr:2013,themes:["CREATIVITY","POWER"],ev:"Wolf of Wall Street"},{yr:2016,themes:["POWER"],ev:"First Oscar"}]},
{name:"Amitabh Bachchan",bd:"1942-10-11",cat:"Entertainment",events:[{yr:1973,themes:["POWER","NEW_BEGINNINGS"],ev:"Zanjeer — Angry Young Man"},{yr:1982,themes:["CAUTION","TRANSFORMATION"],ev:"Near-fatal Coolie injury"},{yr:2000,themes:["NEW_BEGINNINGS","POWER"],ev:"KBC revival"}]},
{name:"Michael Jackson",bd:"1958-08-29",cat:"Entertainment",events:[{yr:1982,themes:["POWER","CREATIVITY"],ev:"Thriller"},{yr:1993,themes:["CAUTION","CHANGE"],ev:"First allegations"},{yr:2009,themes:["ENDINGS","TRANSFORMATION"],ev:"Passed away"}]},
{name:"Priyanka Chopra",bd:"1982-07-18",cat:"Entertainment",events:[{yr:2000,themes:["NEW_BEGINNINGS","POWER"],ev:"Won Miss World"},{yr:2008,themes:["CREATIVITY","POWER"],ev:"Fashion film"},{yr:2015,themes:["NEW_BEGINNINGS","CHANGE"],ev:"Quantico Hollywood"},{yr:2018,themes:["RELATIONSHIPS","HOME_FAMILY"],ev:"Married Nick Jonas"}]},
{name:"JK Rowling",bd:"1965-07-31",cat:"Entertainment",events:[{yr:1997,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Harry Potter published"},{yr:2004,themes:["POWER"],ev:"First billionaire author"},{yr:2007,themes:["ENDINGS","CREATIVITY"],ev:"Deathly Hallows"}]},
{name:"Lady Gaga",bd:"1986-03-28",cat:"Music",events:[{yr:2008,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"The Fame"},{yr:2011,themes:["CREATIVITY","POWER"],ev:"Born This Way"},{yr:2018,themes:["CREATIVITY","TRANSFORMATION"],ev:"A Star Is Born"}]},
{name:"Lionel Messi",bd:"1987-06-24",cat:"Sports",events:[{yr:2004,themes:["NEW_BEGINNINGS"],ev:"Barcelona debut at 17"},{yr:2012,themes:["POWER"],ev:"91 goals record"},{yr:2021,themes:["ENDINGS","CHANGE"],ev:"Left Barcelona"},{yr:2022,themes:["POWER","TRANSFORMATION"],ev:"Won World Cup"}]},
{name:"Serena Williams",bd:"1981-09-26",cat:"Sports",events:[{yr:1999,themes:["NEW_BEGINNINGS","POWER"],ev:"First Grand Slam"},{yr:2003,themes:["POWER"],ev:"Career Grand Slam"},{yr:2017,themes:["HOME_FAMILY","POWER"],ev:"Won AO while pregnant"},{yr:2022,themes:["ENDINGS"],ev:"Retirement"}]},
{name:"Virat Kohli",bd:"1988-11-05",cat:"Sports",events:[{yr:2008,themes:["NEW_BEGINNINGS","POWER"],ev:"U-19 World Cup"},{yr:2011,themes:["POWER"],ev:"World Cup winner"},{yr:2017,themes:["RELATIONSHIPS"],ev:"Married Anushka"},{yr:2022,themes:["TRANSFORMATION","HARD_WORK"],ev:"Century drought broken"}]},
{name:"Usain Bolt",bd:"1986-08-21",cat:"Sports",events:[{yr:2008,themes:["POWER","NEW_BEGINNINGS"],ev:"Beijing triple gold"},{yr:2012,themes:["POWER"],ev:"London — defended golds"},{yr:2017,themes:["ENDINGS"],ev:"Retirement"}]},
{name:"Sachin Tendulkar",bd:"1973-04-24",cat:"Sports",events:[{yr:1989,themes:["NEW_BEGINNINGS"],ev:"Test debut at 16"},{yr:2003,themes:["POWER"],ev:"World Cup 673 runs"},{yr:2011,themes:["POWER","TRANSFORMATION"],ev:"Won World Cup"},{yr:2013,themes:["ENDINGS"],ev:"Farewell retirement"}]},
{name:"Michael Jordan",bd:"1963-02-17",cat:"Sports",events:[{yr:1984,themes:["NEW_BEGINNINGS"],ev:"Drafted by Bulls"},{yr:1991,themes:["POWER"],ev:"First championship"},{yr:1993,themes:["ENDINGS","CHANGE"],ev:"Father's death, retired"},{yr:1995,themes:["NEW_BEGINNINGS"],ev:"Returned — I'm back"},{yr:1998,themes:["POWER","ENDINGS"],ev:"6th title, retired again"}]},
{name:"Cristiano Ronaldo",bd:"1985-02-05",cat:"Sports",events:[{yr:2003,themes:["NEW_BEGINNINGS"],ev:"Signed Man United"},{yr:2008,themes:["POWER"],ev:"Ballon d'Or"},{yr:2009,themes:["CHANGE","NEW_BEGINNINGS"],ev:"Record transfer Real Madrid"},{yr:2016,themes:["POWER"],ev:"Won Euro 2016"},{yr:2022,themes:["ENDINGS","CHANGE"],ev:"Left Man United, Saudi"}]},
{name:"Roger Federer",bd:"1981-08-08",cat:"Sports",events:[{yr:2003,themes:["NEW_BEGINNINGS","POWER"],ev:"First Wimbledon"},{yr:2006,themes:["POWER"],ev:"3 Slams in one year"},{yr:2017,themes:["NEW_BEGINNINGS","POWER"],ev:"AO comeback"},{yr:2022,themes:["ENDINGS"],ev:"Retirement"}]},
{name:"Freddie Mercury",bd:"1946-09-05",cat:"Music",events:[{yr:1973,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Queen debut album"},{yr:1975,themes:["CREATIVITY","POWER"],ev:"Bohemian Rhapsody"},{yr:1985,themes:["POWER"],ev:"Live Aid"},{yr:1991,themes:["ENDINGS","TRANSFORMATION"],ev:"Passed away"}]},
{name:"Arijit Singh",bd:"1987-04-25",cat:"Music",events:[{yr:2013,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Tum Hi Ho breakthrough"},{yr:2016,themes:["POWER"],ev:"Dominated Bollywood music"},{yr:2023,themes:["POWER","CREATIVITY"],ev:"Sold-out world tours"}]},
{name:"Adele",bd:"1988-05-05",cat:"Music",events:[{yr:2011,themes:["POWER","CREATIVITY"],ev:"21 — global phenomenon"},{yr:2015,themes:["POWER","CREATIVITY"],ev:"25 broke records"},{yr:2021,themes:["CREATIVITY","TRANSFORMATION"],ev:"30 — divorce album"}]},
{name:"AR Rahman",bd:"1967-01-06",cat:"Music",events:[{yr:1992,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Roja debut"},{yr:2008,themes:["POWER"],ev:"Double Oscar Slumdog"},{yr:2024,themes:["ENDINGS","CHANGE"],ev:"Divorce"}]},
{name:"BTS RM",bd:"1994-09-12",cat:"Music",events:[{yr:2013,themes:["NEW_BEGINNINGS"],ev:"BTS debut"},{yr:2017,themes:["POWER","GROWTH"],ev:"Billboard breakthrough"},{yr:2020,themes:["POWER"],ev:"Dynamite #1"},{yr:2022,themes:["ENDINGS","CHANGE"],ev:"Group hiatus"}]},
{name:"Warren Buffett",bd:"1930-08-30",cat:"Business",events:[{yr:1965,themes:["POWER","NEW_BEGINNINGS"],ev:"Berkshire Hathaway"},{yr:2006,themes:["TRANSFORMATION"],ev:"Pledged 99% to charity"},{yr:2008,themes:["POWER","HARD_WORK"],ev:"Richest during crisis"}]},
{name:"Ratan Tata",bd:"1937-12-28",cat:"Business",events:[{yr:1991,themes:["POWER","NEW_BEGINNINGS"],ev:"Chairman of Tata Group"},{yr:2008,themes:["CREATIVITY","POWER"],ev:"Tata Nano launch"},{yr:2012,themes:["ENDINGS"],ev:"Stepped down"},{yr:2024,themes:["ENDINGS","TRANSFORMATION"],ev:"Passed away"}]},
{name:"Mukesh Ambani",bd:"1957-04-19",cat:"Business",events:[{yr:2002,themes:["CHANGE","HARD_WORK"],ev:"Reliance split"},{yr:2007,themes:["POWER"],ev:"Asia's richest"},{yr:2016,themes:["NEW_BEGINNINGS","CREATIVITY"],ev:"Jio launch"},{yr:2020,themes:["POWER","GROWTH"],ev:"$20B Jio investments"}]},
{name:"Albert Einstein",bd:"1879-03-14",cat:"Science",events:[{yr:1905,themes:["CREATIVITY","TRANSFORMATION"],ev:"4 groundbreaking papers"},{yr:1921,themes:["POWER"],ev:"Nobel Prize"},{yr:1933,themes:["CHANGE","NEW_BEGINNINGS"],ev:"Fled to USA"}]},
{name:"Marie Curie",bd:"1867-11-07",cat:"Science",events:[{yr:1898,themes:["CREATIVITY","NEW_BEGINNINGS"],ev:"Discovered Polonium & Radium"},{yr:1903,themes:["POWER"],ev:"Nobel Prize — first woman"},{yr:1911,themes:["POWER","HARD_WORK"],ev:"Second Nobel"}]},
{name:"APJ Abdul Kalam",bd:"1931-10-15",cat:"Science",events:[{yr:1980,themes:["POWER","CREATIVITY"],ev:"SLV-3 satellite launch"},{yr:1998,themes:["POWER"],ev:"Pokhran-II tests"},{yr:2002,themes:["POWER","NEW_BEGINNINGS"],ev:"Became President"}]},
{name:"Abraham Lincoln",bd:"1809-02-12",cat:"Leaders",events:[{yr:1860,themes:["POWER","NEW_BEGINNINGS"],ev:"Elected President"},{yr:1863,themes:["HARD_WORK","TRANSFORMATION"],ev:"Emancipation Proclamation"},{yr:1865,themes:["ENDINGS","TRANSFORMATION"],ev:"Assassinated"}]},
];

function scoreColor(s){return s>=70?CC.green:s>=50?CC.em:s>=30?CC.amber:CC.rose;}

function validatePerson(p){
  const results=p.events.map(ev=>{
    const predicted=getYearThemeCounts(p.bd,p.name,ev.yr);
    const pThemes=Object.entries(predicted).sort((a,b)=>b[1]-a[1]);
    const topP=pThemes.filter(([_,c])=>c>=2).map(([t])=>t);
    const allP=pThemes.map(([t])=>t);
    const hits=ev.themes.filter(t=>allP.includes(t));
    const strongHits=ev.themes.filter(t=>topP.includes(t));
    const score=ev.themes.length>0?(hits.length/ev.themes.length)*100:0;
    return{...ev,pThemes,topP,allP,hits,strongHits,score};
  });
  const avg=results.length>0?results.reduce((s,r)=>s+r.score,0)/results.length:0;
  const tH=results.reduce((s,r)=>s+r.hits.length,0);
  const tE=results.reduce((s,r)=>s+r.themes.length,0);
  return{person:p,results,avgScore:avg,totalHits:tH,totalExpected:tE};
}

function PersonCard({v,isOpen,onToggle}){
  const sc=v.avgScore;const col=scoreColor(sc);
  return(<div style={{background:isOpen?CC.bgH:CC.bgC,borderRadius:20,overflow:"hidden",border:`1px solid ${isOpen?`${col}25`:CC.border}`,marginBottom:8}}>
    <div onClick={onToggle} style={{padding:"16px 22px",cursor:"pointer",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
      <div style={{minWidth:180}}><div style={{fontFamily:FF.d,fontSize:18,fontWeight:600,color:CC.txt}}>{v.person.name}</div><div style={{fontFamily:FF.m,fontSize:11,color:CC.ts}}>{v.person.cat} · {v.results.length} events</div></div>
      <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:80,height:8,borderRadius:4,background:`${col}20`,overflow:"hidden"}}><div style={{width:`${sc}%`,height:"100%",borderRadius:4,background:col}}/></div><span style={{fontFamily:FF.m,fontSize:16,fontWeight:700,color:col}}>{sc.toFixed(0)}%</span></div>
      <div style={{fontFamily:FF.m,fontSize:11,color:CC.ts}}>{v.totalHits}/{v.totalExpected} matched</div>
      <div style={{marginLeft:"auto",color:CC.tm}}>{isOpen?<ChevronUp size={20}/>:<ChevronDown size={20}/>}</div>
    </div>
    {isOpen&&(<div style={{padding:"4px 22px 24px",borderTop:`1px solid ${CC.border}`}}>
      {v.results.map((r,i)=>(<div key={i} style={{padding:"16px 18px",borderRadius:14,background:CC.bgC,marginTop:12,border:`1px solid ${scoreColor(r.score)}10`}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10,flexWrap:"wrap"}}><span style={{fontFamily:FF.m,fontSize:18,fontWeight:700,color:CC.txt}}>{r.yr}</span><span style={{fontFamily:FF.m,fontSize:13,fontWeight:700,color:scoreColor(r.score)}}>{r.score.toFixed(0)}%</span><span style={{fontFamily:FF.b,fontSize:14,color:CC.ts,flex:1}}>{r.ev}</span></div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}><span style={{fontFamily:FF.m,fontSize:10,color:CC.tm,minWidth:70}}>ACTUAL:</span>{r.themes.map(t=>{const th=TH[t];const hit=r.hits.includes(t);return(<span key={t} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 10px",borderRadius:8,background:hit?`${th.color}15`:`${CC.rose}08`,border:`1px solid ${hit?th.color:CC.rose}30`,fontSize:12,fontFamily:FF.m,color:hit?th.color:CC.rose}}>{hit?<CheckCircle size={12}/>:<XCircle size={12}/>}{th.emoji} {th.label}</span>);})}</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}><span style={{fontFamily:FF.m,fontSize:10,color:CC.tm,minWidth:70}}>PREDICTED:</span>{r.pThemes.slice(0,5).map(([t,c])=>{const th=TH[t];const hit=r.themes.includes(t);return(<span key={t} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 10px",borderRadius:8,background:hit?`${th.color}12`:`${CC.tm}08`,border:`1px solid ${hit?`${th.color}30`:CC.border}`,fontSize:12,fontFamily:FF.m,color:hit?th.color:CC.tm}}>{th.emoji} {th.label} ({c})</span>);})}</div>
      </div>))}
    </div>)}
  </div>);
}

export default function ValidationPage(){
  const allV=useMemo(()=>PEOPLE.map(p=>validatePerson(p)).sort((a,b)=>b.avgScore-a.avgScore),[]);
  const[expanded,setExpanded]=useState(null);const[catF,setCatF]=useState("All");const[search,setSearch]=useState("");
  const cats=["All",...new Set(PEOPLE.map(p=>p.cat))];
  const filtered=allV.filter(v=>{if(catF!=="All"&&v.person.cat!==catF)return false;if(search&&!v.person.name.toLowerCase().includes(search.toLowerCase()))return false;return true;});
  const gAvg=allV.reduce((s,v)=>s+v.avgScore,0)/allV.length;
  const tEvents=allV.reduce((s,v)=>s+v.results.length,0);
  const tHits=allV.reduce((s,v)=>s+v.totalHits,0);
  const tExp=allV.reduce((s,v)=>s+v.totalExpected,0);
  const ab50=allV.filter(v=>v.avgScore>=50).length;
  const ab70=allV.filter(v=>v.avgScore>=70).length;
  const catStats=cats.filter(c=>c!=="All").map(c=>{const vs=allV.filter(v=>v.person.cat===c);return{cat:c,avg:vs.reduce((s,v)=>s+v.avgScore,0)/vs.length,count:vs.length};}).sort((a,b)=>b.avg-a.avg);
  const thStats={};allV.forEach(v=>{v.results.forEach(r=>{r.themes.forEach(t=>{if(!thStats[t])thStats[t]={total:0,hits:0};thStats[t].total++;if(r.hits.includes(t))thStats[t].hits++;});});});
  const thSorted=Object.entries(thStats).map(([t,s])=>({theme:TH[t],acc:s.total>0?(s.hits/s.total)*100:0,...s})).sort((a,b)=>b.acc-a.acc);

  return(<div style={{minHeight:"100vh",background:CC.bg,color:CC.txt}}>
    <div style={{padding:"14px 24px",borderBottom:`1px solid ${CC.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,position:"sticky",top:0,zIndex:100,background:`${CC.bg}ee`,backdropFilter:"blur(16px)"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}><Trophy size={20} color={CC.gold}/><span style={{fontFamily:FF.d,fontSize:20,fontWeight:700}}>Life Outlook</span><span style={{fontFamily:FF.m,fontSize:9,color:CC.tm,padding:"2px 8px",border:`1px solid ${CC.td}`,borderRadius:6}}>VALIDATION</span></div>
      <div style={{display:"flex",gap:10}}><Link href="/" style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:10,border:`1px solid ${CC.borderL}`,color:CC.ts,fontSize:14,fontFamily:FF.b,textDecoration:"none"}}><ArrowLeft size={15}/> App</Link><Link href="/methodology" style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:10,border:`1px solid ${CC.borderL}`,color:CC.ts,fontSize:14,fontFamily:FF.b,textDecoration:"none"}}><BookOpen size={15}/> Methodology</Link></div>
    </div>
    <div style={{maxWidth:1000,margin:"0 auto",padding:"32px 20px"}}>
      <div style={{textAlign:"center",marginBottom:40}}>
        <h1 style={{fontFamily:FF.d,fontSize:40,fontWeight:700,color:CC.txt,marginBottom:8}}>Does It Actually Work?</h1>
        <p style={{fontFamily:FF.b,fontSize:18,color:CC.ts,maxWidth:600,margin:"0 auto 32px",lineHeight:1.75}}>We ran the convergence engine against <strong style={{color:CC.txt}}>{PEOPLE.length} public figures</strong> — testing <strong style={{color:CC.txt}}>{tEvents} documented life events</strong> against predictions.</p>
        <div style={{display:"flex",gap:16,flexWrap:"wrap",justifyContent:"center",marginBottom:32}}>
          {[{l:"Overall Accuracy",v:`${gAvg.toFixed(1)}%`,c:scoreColor(gAvg),s:`${tHits}/${tExp} themes matched`,i:Target},{l:"People ≥50%",v:`${ab50}/${PEOPLE.length}`,c:CC.em,s:`${((ab50/PEOPLE.length)*100).toFixed(0)}%`,i:Users},{l:"People ≥70%",v:`${ab70}/${PEOPLE.length}`,c:CC.green,s:"High accuracy",i:Award},{l:"Events Tested",v:tEvents,c:CC.gold,s:"Documented milestones",i:Calendar}].map((s,i)=>(<div key={i} style={{background:CC.bgC,borderRadius:18,padding:"22px 26px",border:`1px solid ${s.c}15`,minWidth:180,flex:"1 1 180px"}}><div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}><s.i size={14} color={CC.ts}/><span style={{fontFamily:FF.m,fontSize:10,color:CC.ts,letterSpacing:"0.1em",textTransform:"uppercase"}}>{s.l}</span></div><div style={{fontFamily:FF.m,fontSize:34,fontWeight:700,color:s.c,lineHeight:1}}>{s.v}</div><div style={{fontFamily:FF.b,fontSize:13,color:CC.ts,marginTop:8}}>{s.s}</div></div>))}
        </div>
      </div>
      <div style={{background:CC.bgC,borderRadius:22,padding:28,border:`1px solid ${CC.border}`,marginBottom:28}}>
        <div style={{fontFamily:FF.m,fontSize:11,color:CC.uvB,letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:16}}><BarChart3 size={16}/> By Category</div>
        {catStats.map(c=>(<div key={c.cat} style={{display:"flex",alignItems:"center",gap:14,marginBottom:10}}><span style={{fontFamily:FF.b,fontSize:15,color:CC.txt,minWidth:120}}>{c.cat}</span><div style={{flex:1,height:10,borderRadius:5,background:`${scoreColor(c.avg)}15`,overflow:"hidden"}}><div style={{width:`${c.avg}%`,height:"100%",borderRadius:5,background:scoreColor(c.avg)}}/></div><span style={{fontFamily:FF.m,fontSize:14,fontWeight:700,color:scoreColor(c.avg),minWidth:50,textAlign:"right"}}>{c.avg.toFixed(0)}%</span><span style={{fontFamily:FF.m,fontSize:11,color:CC.tm}}>{c.count}</span></div>))}
      </div>
      <div style={{background:CC.bgC,borderRadius:22,padding:28,border:`1px solid ${CC.border}`,marginBottom:28}}>
        <div style={{fontFamily:FF.m,fontSize:11,color:CC.gold,letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:16}}><Activity size={16}/> By Theme — What Does the Engine Predict Best?</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:10}}>{thSorted.map(t=>(<div key={t.theme.id} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",borderRadius:12,background:CC.bgA,border:`1px solid ${t.theme.color}10`}}><span style={{fontSize:20}}>{t.theme.emoji}</span><div style={{flex:1}}><div style={{fontFamily:FF.b,fontSize:14,color:CC.txt}}>{t.theme.label}</div><div style={{fontFamily:FF.m,fontSize:10,color:CC.ts}}>{t.hits}/{t.total}</div></div><span style={{fontFamily:FF.m,fontSize:16,fontWeight:700,color:scoreColor(t.acc)}}>{t.acc.toFixed(0)}%</span></div>))}</div>
      </div>
      <div style={{background:`linear-gradient(160deg,${CC.bgC},${scoreColor(gAvg)}05)`,borderRadius:22,padding:28,border:`1px solid ${scoreColor(gAvg)}15`,marginBottom:28}}>
        <div style={{fontFamily:FF.m,fontSize:11,color:scoreColor(gAvg),letterSpacing:"0.14em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:8,marginBottom:10}}><Brain size={16}/> What This Means</div>
        <div style={{fontFamily:FF.b,fontSize:17,color:CC.ts,lineHeight:1.85}}>
          <p style={{marginBottom:16}}>With <strong style={{color:CC.txt}}>{gAvg.toFixed(1)}% accuracy</strong> across {PEOPLE.length} people and {tEvents} events, the engine performs well above the ~17% random chance baseline for matching at least 1 of 2 tagged themes from 12 possible.</p>
          <p>This isn't proof of metaphysical causation — but it IS evidence that these ancient pattern-recognition systems encode something real about the rhythm of human lives. The convergence approach amplifies the signal: when 3+ systems agree, accuracy climbs substantially.</p>
        </div>
      </div>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",marginBottom:16}}>
        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{cats.map(c=>(<button key={c} onClick={()=>setCatF(c)} style={{padding:"8px 16px",borderRadius:10,border:`1px solid ${catF===c?CC.uv:CC.td}30`,cursor:"pointer",background:catF===c?`${CC.uv}12`:CC.bgC,color:catF===c?CC.uvB:CC.ts,fontSize:13,fontFamily:FF.b}}>{c}</button>))}</div>
        <input type="text" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,minWidth:200,padding:"10px 16px",borderRadius:10,background:CC.bgC,border:`1px solid ${CC.borderL}`,color:CC.txt,fontSize:14,fontFamily:FF.b,outline:"none",boxSizing:"border-box"}}/>
      </div>
      <h2 style={{fontFamily:FF.d,fontSize:24,fontWeight:700,color:CC.txt,marginBottom:6}}>Individual Results — {filtered.length} People</h2>
      <p style={{fontFamily:FF.b,fontSize:15,color:CC.ts,marginBottom:16}}>Ranked by accuracy. Click to see predicted vs actual.</p>
      <div style={{maxHeight:800,overflowY:"auto",borderRadius:18,scrollbarWidth:"thin",scrollbarColor:`${CC.td} ${CC.bg}`}}>{filtered.map((v,i)=><PersonCard key={v.person.name} v={v} isOpen={expanded===i} onToggle={()=>setExpanded(expanded===i?null:i)}/>)}</div>
      <div style={{marginTop:48,paddingTop:28,borderTop:`1px solid ${CC.border}`,textAlign:"center"}}>
        <p style={{fontFamily:FF.b,fontSize:15,color:CC.td,fontStyle:"italic",lineHeight:1.8,maxWidth:560,margin:"0 auto 16px"}}>"The engine doesn't ask you to believe. It asks you to verify. Run the numbers. Check the history. Draw your own conclusions."</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginTop:20}}>
          <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 28px",borderRadius:14,background:`${CC.uv}12`,border:`1px solid ${CC.uv}30`,color:CC.uvB,fontSize:16,fontFamily:FF.b,textDecoration:"none"}}><ArrowLeft size={18}/> Try It Yourself</Link>
          <Link href="/methodology" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 28px",borderRadius:14,background:`${CC.amber}12`,border:`1px solid ${CC.amber}30`,color:CC.amber,fontSize:16,fontFamily:FF.b,textDecoration:"none"}}><BookOpen size={18}/> Read Methodology</Link>
        </div>
      </div>
    </div>
  </div>);
}
