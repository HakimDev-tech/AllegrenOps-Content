import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from "remotion";
import {Backdrop, Scene, Eyebrow, Title, IngredientFlow} from "../../src/components";
import {BRAND as C} from "../../src/brand";

const Hook:React.FC=()=> <Scene tag="A SUPPLIER CHANGE">
 <Eyebrow color={C.amber}>WHICH RECIPES NEED REVIEW?</Eyebrow>
 <Title size={96}>ONE</Title><Title size={102} color={C.lime}>CHANGE.</Title><Title size={96}>MANY RECORDS.</Title>
 <div style={{display:"flex",gap:8,marginTop:32}}>{Array.from({length:8},(_,i)=><div key={i} style={{height:64,flex:1,background:i===5?C.amber:C.surface,border:"1px solid "+C.line}}/>)}</div>
</Scene>;

const Triggers:React.FC=()=> <Scene tag="INGREDIENT CHANGE IMPACT">
 <Eyebrow>TRACE THE SOURCE</Eyebrow>
 {["SUPPLIER EVIDENCE","INGREDIENT ASSERTION","RECIPE REVISION"].map((s,i)=><div key={s} style={{marginTop:24,padding:"25px 22px",background:C.surface,borderLeft:"5px solid "+(i===2?C.lime:C.amber),fontSize:29,fontWeight:850}}>{s}</div>)}
</Scene>;

const Records:React.FC=()=> <Scene tag="ENGLAND / 14-CATEGORY PROFILE">
 <Eyebrow>ALLERGENOPS</Eyebrow>
 <Title size={86}>REVIEW THE</Title><Title size={100} color={C.lime}>MATRIX.</Title>
 <div style={{marginTop:28}}><IngredientFlow compact/></div>
 <p style={{fontSize:22,color:C.muted,marginTop:24}}>Versioned recipes · human review · local records</p>
</Scene>;

const Human:React.FC=()=> <Scene tag="THE OPERATOR STAYS IN CONTROL">
 <Eyebrow color={C.amber}>NOT AUTOMATIC APPROVAL</Eyebrow>
 <Title size={88}>CHECK THE</Title><Title size={96}>EVIDENCE.</Title>
 <Title size={86} color={C.lime}>VERIFY THE</Title><Title size={96}>RECIPE.</Title>
</Scene>;

const End:React.FC=()=> <Scene tag="HK LABS / ALLERGENOPS">
 <div style={{fontFamily:C.mono,fontSize:18,color:C.lime,letterSpacing:3}}>HK LABS</div>
 <Title size={108}>ALLERGEN</Title><Title size={108} color={C.lime}>OPS.</Title>
 <p style={{fontSize:25,fontWeight:800,marginTop:24}}>LOCAL-FIRST RECORD KEEPING</p>
 <p style={{fontSize:18,color:C.amber,fontWeight:900}}>TECHNICAL PREVIEW · SYNTHETIC DATA ONLY</p>
 <p style={{fontSize:18,color:C.muted}}>ENGLAND SCOPE · NOT A CERTIFICATION</p>
 <div style={{marginTop:28,padding:18,background:C.lime,color:C.ink,fontSize:23,fontWeight:900}}>VIEW PRODUCT OVERVIEW</div>
</Scene>;

export const J1Short:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill><Backdrop index={Math.floor(f/120)}/>
  <Sequence from={0} durationInFrames={120}><Hook/></Sequence>
  <Sequence from={120} durationInFrames={120}><Triggers/></Sequence>
  <Sequence from={240} durationInFrames={210}><Records/></Sequence>
  <Sequence from={450} durationInFrames={150}><Human/></Sequence>
  <Sequence from={600} durationInFrames={150}><End/></Sequence>
  <Audio src={staticFile("J1/short/voice.wav")}/>
 </AbsoluteFill>;
};
