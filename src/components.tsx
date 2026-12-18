import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {BRAND as C} from "./brand";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};

export const Backdrop: React.FC<{index?:number}> = ({index=0}) => {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{background:C.bg, color:C.text, overflow:"hidden", fontFamily:C.font}}>
    <div style={{position:"absolute",inset:0,opacity:.18,backgroundImage:"linear-gradient(90deg,#344438 1px,transparent 1px),linear-gradient(#344438 1px,transparent 1px)",backgroundSize:"108px 108px",transform:`translateY(${(f*.32)%108}px)`}}/>
    <div style={{position:"absolute",right:-220,top:180+index*90,width:620,height:620,border:"1px solid "+C.line,borderRadius:"50%",opacity:.35}}/>
    <div style={{position:"absolute",right:-120,top:280+index*90,width:420,height:420,border:"1px solid "+C.line,borderRadius:"50%",opacity:.3}}/>
  </AbsoluteFill>;
};

export const Header: React.FC<{tag:string}> = ({tag}) => <div style={{position:"absolute",top:92,left:78,right:78,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:18,fontWeight:850,letterSpacing:2}}>
  <span>HK LABS <span style={{color:C.lime}}>/</span> ALLERGENOPS</span>
  <span style={{fontFamily:C.mono,fontSize:13,color:C.muted,letterSpacing:1.2}}>{tag}</span>
</div>;

export const Title: React.FC<{children:React.ReactNode;size?:number;color?:string;delay?:number}> = ({children,size=94,color=C.text,delay=0}) => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const p=spring({frame:Math.max(0,f-delay),fps,config:{damping:18,stiffness:145,mass:.82}});
  return <div style={{fontSize:size,fontWeight:900,lineHeight:.96,letterSpacing:-4.5,color,opacity:interpolate(p,[0,1],[0,1]),transform:`translateY(${interpolate(p,[0,1],[30,0])}px)`}}>{children}</div>;
};

export const Eyebrow: React.FC<{children:React.ReactNode;color?:string}> = ({children,color=C.lime}) => <div style={{fontFamily:C.mono,fontWeight:800,fontSize:16,letterSpacing:2,color,textTransform:"uppercase"}}>{children}</div>;

export const Scene: React.FC<{tag:string;children:React.ReactNode}> = ({tag,children}) => {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{padding:"190px 78px 170px",justifyContent:"center",gap:28}}>
    <Header tag={tag}/>
    <div style={{position:"absolute",top:158,left:78,right:78,height:2,background:C.line}}>
      <div style={{height:2,width:interpolate(f,[0,18],[0,924],clamp),background:C.lime}}/>
    </div>
    {children}
    <div style={{position:"absolute",bottom:82,left:78,right:78,display:"flex",justifyContent:"space-between",fontFamily:C.mono,fontSize:13,color:C.muted,letterSpacing:1}}>
      <span>FOOD OPERATIONS / ENGLAND SCOPE</span><span>HKLABS</span>
    </div>
  </AbsoluteFill>;
};

export const IngredientFlow: React.FC<{compact?:boolean}> = ({compact=false}) => {
  const f=useCurrentFrame();
  const items=["INGREDIENT","ALLERGEN RECORD","RECIPE","MATRIX"];
  return <div style={{display:"flex",flexDirection:"column",gap:compact?12:18}}>
    {items.map((item,i)=><div key={item} style={{display:"flex",alignItems:"center",gap:18,opacity:interpolate(f,[i*5,i*5+8],[.25,1],clamp),transform:`translateX(${interpolate(f,[i*5,i*5+8],[22,0],clamp)}px)`}}>
      <div style={{width:48,height:48,border:"1px solid "+(i===3?C.lime:C.line),background:i===3?C.lime:C.surface,display:"grid",placeItems:"center",color:i===3?C.ink:C.text,fontFamily:C.mono,fontWeight:900}}>{String(i+1).padStart(2,"0")}</div>
      <div style={{flex:1,padding:"20px 22px",border:"1px solid "+C.line,background:C.surface,fontSize:compact?22:27,fontWeight:800,letterSpacing:.4}}>{item}</div>
      {i<3&&<div style={{position:"absolute",marginTop:82,marginLeft:22,width:2,height:16,background:C.lime,opacity:.7}}/>}
    </div>)}
  </div>;
};
