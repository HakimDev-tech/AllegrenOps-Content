import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from "remotion";
import {Backdrop, Scene, Eyebrow, Title, IngredientFlow} from "../../src/components";
import {BRAND as C} from "../../src/brand";
import {SEGMENTS} from "./timing.generated";

const timing=(key:string)=> {
 const found=SEGMENTS.find((s)=>s.key===key);
 if(!found) throw new Error("Missing generated narration segment: "+key);
 return found;
};
const Shot:React.FC<{segment:string;children:React.ReactNode}>=({segment,children})=>{
 const s=timing(segment);
 return <Sequence from={s.startFrame} durationInFrames={s.durationFrames}>{children}</Sequence>;
};

const Hook:React.FC=()=> <Scene tag="THE RECORD GAP">
  <Eyebrow>ALLERGEN INFORMATION</Eyebrow>
  <Title size={104}>KEPT</Title><Title size={116} color={C.lime}>TRACEABLE.</Title>
  <div style={{marginTop:38,fontSize:25,color:C.muted}}>SUPPLIER EVIDENCE · INGREDIENTS · RECIPES</div>
</Scene>;

const Evidence:React.FC=()=> <Scene tag="INGREDIENT EVIDENCE">
  <Eyebrow color={C.amber}>START WITH THE SOURCE</Eyebrow>
  <Title size={92}>SUPPLIER</Title><Title size={104} color={C.lime}>EVIDENCE.</Title>
  <div style={{display:"flex",flexDirection:"column",gap:16,marginTop:28}}>
    {["SOURCE DOCUMENT","INGREDIENT ASSERTIONS","HUMAN VERIFICATION"].map((s,i)=><div key={s} style={{padding:"22px 24px",border:"1px solid "+C.line,background:C.surface,fontSize:25,fontWeight:800,display:"flex",justifyContent:"space-between"}}><span>{s}</span><span style={{color:i===2?C.lime:C.amber}}>0{i+1}</span></div>)}
  </div>
</Scene>;

const Workflow:React.FC=()=> <Scene tag="VERSIONED RECIPE RECORDS">
  <Eyebrow>ENGLAND REFERENCE PROFILE</Eyebrow>
  <Title size={82}>14-CATEGORY</Title><Title size={92} color={C.lime}>MATRIX.</Title>
  <div style={{marginTop:26}}><IngredientFlow/></div>
</Scene>;

const Review:React.FC=()=> <Scene tag="CHANGE IMPACT / HUMAN REVIEW">
  <Eyebrow color={C.amber}>WHEN AN INGREDIENT CHANGES</Eyebrow>
  <Title size={88}>SURFACE</Title><Title size={100} color={C.lime}>THE RECIPES.</Title>
  <p style={{fontSize:27,lineHeight:1.35,color:C.muted,marginTop:28}}>Affected recipe revisions can be brought forward for an operator to review.</p>
  <div style={{marginTop:24,padding:"20px 22px",borderLeft:"5px solid "+C.lime,background:C.surface,fontSize:22,fontWeight:800}}>HUMAN REVIEW — NOT AUTOMATIC APPROVAL</div>
</Scene>;

const Local:React.FC=()=> <Scene tag="LOCAL-FIRST WORKSPACE">
 <Eyebrow>YOUR BROWSER / YOUR WORKSPACE</Eyebrow>
 <Title size={92}>LOCAL</Title><Title size={104} color={C.lime}>RECORDS.</Title>
 <div style={{marginTop:32,padding:"26px 24px",background:C.surface,border:"1px solid "+C.line,fontSize:24,fontWeight:800}}>APP SHELL CAN LOAD OFFLINE AFTER FIRST ONLINE INSTALLATION</div>
 <p style={{fontSize:20,color:C.muted,marginTop:22}}>Workspace data is stored in browser IndexedDB.</p>
</Scene>;

const End:React.FC=()=> <Scene tag="HK LABS / PRODUCT PREVIEW">
  <div style={{fontFamily:C.mono,fontSize:18,color:C.lime,letterSpacing:3}}>HK LABS PRESENTS</div>
  <Title size={108}>ALLERGEN</Title><Title size={112} color={C.lime}>OPS.</Title>
  <div style={{fontSize:26,fontWeight:800,marginTop:24}}>LOCAL-FIRST RECORD KEEPING</div>
  <div style={{fontSize:19,color:C.amber,marginTop:16,fontWeight:900}}>TECHNICAL PREVIEW · SYNTHETIC DATA ONLY</div>
  <div style={{fontSize:18,color:C.muted,marginTop:12}}>ENGLAND REFERENCE PROFILE · 14 CATEGORIES</div>
  <div style={{marginTop:32,padding:"18px 22px",background:C.lime,color:C.ink,fontWeight:900,fontSize:23,alignSelf:"flex-start"}}>VIEW PRODUCT OVERVIEW ↗</div>
</Scene>;

export const J1Reel:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill><Backdrop index={Math.floor(f/150)}/>
  <Shot segment="hook"><Hook/></Shot>
  <Shot segment="evidence"><Evidence/></Shot>
  <Shot segment="matrix"><Workflow/></Shot>
  <Shot segment="review"><Review/></Shot>
  <Shot segment="local"><Local/></Shot>
  <Shot segment="preview"><End/></Shot>
  <Audio src={staticFile("J1/reel/voice.wav")}/>
 </AbsoluteFill>;
};
