import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from "remotion";
import {Backdrop, Scene, Eyebrow, Title, IngredientFlow} from "../../src/components";
import {BRAND as C} from "../../src/brand";

const Hook:React.FC=()=> <Scene tag="THE RECORD GAP">
  <Eyebrow>WHEN A RECIPE CHANGES</Eyebrow>
  <Title size={108}>DID THE</Title><Title size={116} color={C.lime} delay={5}>RECORD?</Title>
  <div style={{marginTop:38,height:8,background:C.line,width:"100%"}}><div style={{height:8,width:"72%",background:C.amber}}/></div>
  <div style={{fontSize:24,color:C.muted,marginTop:16}}>INGREDIENTS · RECIPES · ALLERGEN INFORMATION</div>
</Scene>;

const Drift:React.FC=()=> <Scene tag="THE OPERATIONAL PROBLEM">
  <Eyebrow color={C.amber}>THREE RECORDS. ONE CHANGE.</Eyebrow>
  <div style={{display:"flex",flexDirection:"column",gap:20,marginTop:24}}>
    {["SUPPLIER INFORMATION","INGREDIENT LIST","RECIPE RECORD"].map((s,i)=><div key={s} style={{padding:"26px 24px",border:"1px solid "+C.line,background:C.surface,display:"flex",justifyContent:"space-between",fontSize:25,fontWeight:800,transform:`translateX(${i%2?20:-12}px)`}}><span>{s}</span><span style={{color:i===1?C.red:C.amber}}>REVIEW</span></div>)}
  </div>
  <div style={{fontSize:27,fontWeight:750,marginTop:30}}>When one changes, the others may need review.</div>
</Scene>;

const Workflow:React.FC=()=> <Scene tag="A PLACE FOR THE RECORDS">
  <Eyebrow>ALLERGENOPS WORKSPACE</Eyebrow>
  <Title size={82}>KEEP THE</Title><Title size={94} color={C.lime}>PICTURE</Title><Title size={94}>TOGETHER.</Title>
  <div style={{marginTop:28}}><IngredientFlow/></div>
</Scene>;

const Responsibility:React.FC=()=> <Scene tag="HUMAN REVIEW MATTERS">
  <Eyebrow color={C.amber}>ORGANISE THE RECORDS</Eyebrow>
  <Title size={92}>CHECK.</Title><Title size={92}>VERIFY.</Title><Title size={92} color={C.lime}>UPDATE.</Title>
  <p style={{fontSize:26,lineHeight:1.35,color:C.muted,marginTop:24}}>Use current supplier information and verify each recipe. The business remains responsible for its records.</p>
</Scene>;

const End:React.FC=()=> <Scene tag="HK LABS / PRODUCT 02">
  <div style={{fontFamily:C.mono,fontSize:18,color:C.lime,letterSpacing:3}}>HK LABS PRESENTS</div>
  <Title size={112}>ALLERGEN</Title><Title size={112} color={C.lime}>OPS.</Title>
  <div style={{fontSize:27,fontWeight:800,marginTop:26}}>OFFLINE-FIRST ALLERGEN RECORDS</div>
  <div style={{fontSize:20,color:C.muted,marginTop:18}}>CURRENT DOCUMENTED REGULATORY SCOPE: ENGLAND</div>
  <div style={{marginTop:42,padding:"20px 24px",background:C.lime,color:C.ink,fontWeight:900,fontSize:25,alignSelf:"flex-start"}}>EXPLORE THE PRODUCT ↗</div>
</Scene>;

export const J1Reel:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill><Backdrop index={Math.floor(f/150)}/>
  <Sequence from={0} durationInFrames={120}><Hook/></Sequence>
  <Sequence from={120} durationInFrames={180}><Drift/></Sequence>
  <Sequence from={300} durationInFrames={210}><Workflow/></Sequence>
  <Sequence from={510} durationInFrames={180}><Responsibility/></Sequence>
  <Sequence from={690} durationInFrames={210}><End/></Sequence>
  <Audio src={staticFile("J1/reel/voice.wav")}/>
 </AbsoluteFill>;
};
