const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GameMap3D-4NdMDGDG-bffFc5h3.js","assets/index-CKZJNyg_.js"])))=>i.map(i=>d[i]);
import{E as p,W as te,J as Re,e as ot,I as nt,Q as at,a as ee,R,j as st,u as lt,V as ct,C as Rt,b as St,c as Lt,d as T,f as Ot,Z as At,_ as dt,P as Le,B as re,g as Oe,h as q,i as Fe,H as Ae,S as de,k as J,q as ht,z as pt,N as ut,r as mt,l as $e,m as gt,n as be,o as ft,p as oe}from"./index-CKZJNyg_.js";const Ue=(r,i=Ue,o=i.f||(i.f=["assets/GameMap3D-4NdMDGDG.js","assets/index-CNEEITEY.js"]))=>r.map(n=>o[n]);function yt(){return pt}function xt(r){return Ae("MuiTypography",r)}de("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]);const Et={primary:!0,secondary:!0,error:!0,info:!0,success:!0,warning:!0,textPrimary:!0,textSecondary:!0,textDisabled:!0},Gt=yt(),Ft=r=>{const{align:i,gutterBottom:o,noWrap:n,paragraph:a,variant:l,classes:s}=r,c={root:["root",l,r.align!=="inherit"&&`align${J(i)}`,o&&"gutterBottom",n&&"noWrap",a&&"paragraph"]};return Oe(c,xt,s)},bt=q("span",{name:"MuiTypography",slot:"Root",overridesResolver:(r,i)=>{const{ownerState:o}=r;return[i.root,o.variant&&i[o.variant],o.align!=="inherit"&&i[`align${J(o.align)}`],o.noWrap&&i.noWrap,o.gutterBottom&&i.gutterBottom,o.paragraph&&i.paragraph]}})(Fe(({theme:r})=>{var i;return{margin:0,variants:[{props:{variant:"inherit"},style:{font:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}},...Object.entries(r.typography).filter(([o,n])=>o!=="inherit"&&n&&typeof n=="object").map(([o,n])=>({props:{variant:o},style:n})),...Object.entries(r.palette).filter(ht()).map(([o])=>({props:{color:o},style:{color:(r.vars||r).palette[o].main}})),...Object.entries(((i=r.palette)==null?void 0:i.text)||{}).filter(([,o])=>typeof o=="string").map(([o])=>({props:{color:`text${J(o)}`},style:{color:(r.vars||r).palette.text[o]}})),{props:({ownerState:o})=>o.align!=="inherit",style:{textAlign:"var(--Typography-textAlign)"}},{props:({ownerState:o})=>o.noWrap,style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},{props:({ownerState:o})=>o.gutterBottom,style:{marginBottom:"0.35em"}},{props:({ownerState:o})=>o.paragraph,style:{marginBottom:16}}]}})),Te={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},Tt=p.forwardRef(function(r,i){const{color:o,...n}=Le({props:r,name:"MuiTypography"}),a=!Et[o],l=Gt({...n,...a&&{color:o}}),{align:s="inherit",className:c,component:L,gutterBottom:u=!1,noWrap:f=!1,paragraph:O=!1,variant:S="body1",variantMapping:A=Te,...m}=l,x={...l,align:s,color:o,className:c,component:L,gutterBottom:u,noWrap:f,paragraph:O,variant:S,variantMapping:A},C=L||(O?"p":A[S]||Te[S])||"span",W=Ft(x);return R.jsx(bt,{as:C,ref:i,className:re(W.root,c),...m,ownerState:x,style:{...s!=="inherit"&&{"--Typography-textAlign":s},...m.style}})});function Wt(r){return Ae("MuiDialog",r)}const me=de("MuiDialog",["root","scrollPaper","scrollBody","container","paper","paperScrollPaper","paperScrollBody","paperWidthFalse","paperWidthXs","paperWidthSm","paperWidthMd","paperWidthLg","paperWidthXl","paperFullWidth","paperFullScreen"]),He=p.createContext({}),Mt=q(ut,{name:"MuiDialog",slot:"Backdrop",overrides:(r,i)=>i.backdrop})({zIndex:-1}),vt=r=>{const{classes:i,scroll:o,maxWidth:n,fullWidth:a,fullScreen:l}=r,s={root:["root"],container:["container",`scroll${J(o)}`],paper:["paper",`paperScroll${J(o)}`,`paperWidth${J(String(n))}`,a&&"paperFullWidth",l&&"paperFullScreen"]};return Oe(s,Wt,i)},It=q(mt,{name:"MuiDialog",slot:"Root",overridesResolver:(r,i)=>i.root})({"@media print":{position:"absolute !important"}}),wt=q("div",{name:"MuiDialog",slot:"Container",overridesResolver:(r,i)=>{const{ownerState:o}=r;return[i.container,i[`scroll${J(o.scroll)}`]]}})({height:"100%","@media print":{height:"auto"},outline:0,variants:[{props:{scroll:"paper"},style:{display:"flex",justifyContent:"center",alignItems:"center"}},{props:{scroll:"body"},style:{overflowY:"auto",overflowX:"hidden",textAlign:"center","&::after":{content:'""',display:"inline-block",verticalAlign:"middle",height:"100%",width:"0"}}}]}),Nt=q($e,{name:"MuiDialog",slot:"Paper",overridesResolver:(r,i)=>{const{ownerState:o}=r;return[i.paper,i[`scrollPaper${J(o.scroll)}`],i[`paperWidth${J(String(o.maxWidth))}`],o.fullWidth&&i.paperFullWidth,o.fullScreen&&i.paperFullScreen]}})(Fe(({theme:r})=>({margin:32,position:"relative",overflowY:"auto","@media print":{overflowY:"visible",boxShadow:"none"},variants:[{props:{scroll:"paper"},style:{display:"flex",flexDirection:"column",maxHeight:"calc(100% - 64px)"}},{props:{scroll:"body"},style:{display:"inline-block",verticalAlign:"middle",textAlign:"initial"}},{props:({ownerState:i})=>!i.maxWidth,style:{maxWidth:"calc(100% - 64px)"}},{props:{maxWidth:"xs"},style:{maxWidth:r.breakpoints.unit==="px"?Math.max(r.breakpoints.values.xs,444):`max(${r.breakpoints.values.xs}${r.breakpoints.unit}, 444px)`,[`&.${me.paperScrollBody}`]:{[r.breakpoints.down(Math.max(r.breakpoints.values.xs,444)+64)]:{maxWidth:"calc(100% - 64px)"}}}},...Object.keys(r.breakpoints.values).filter(i=>i!=="xs").map(i=>({props:{maxWidth:i},style:{maxWidth:`${r.breakpoints.values[i]}${r.breakpoints.unit}`,[`&.${me.paperScrollBody}`]:{[r.breakpoints.down(r.breakpoints.values[i]+64)]:{maxWidth:"calc(100% - 64px)"}}}})),{props:({ownerState:i})=>i.fullWidth,style:{width:"calc(100% - 64px)"}},{props:({ownerState:i})=>i.fullScreen,style:{margin:0,width:"100%",maxWidth:"100%",height:"100%",maxHeight:"none",borderRadius:0,[`&.${me.paperScrollBody}`]:{margin:0,maxWidth:"100%"}}}]}))),Ct=p.forwardRef(function(r,i){const o=Le({props:r,name:"MuiDialog"}),n=gt(),a={enter:n.transitions.duration.enteringScreen,exit:n.transitions.duration.leavingScreen},{"aria-describedby":l,"aria-labelledby":s,"aria-modal":c=!0,BackdropComponent:L,BackdropProps:u,children:f,className:O,disableEscapeKeyDown:S=!1,fullScreen:A=!1,fullWidth:m=!1,maxWidth:x="sm",onBackdropClick:C,onClick:W,onClose:z,open:G,PaperComponent:d=$e,PaperProps:h={},scroll:y="paper",slots:g={},slotProps:F={},TransitionComponent:b=be,transitionDuration:I=a,TransitionProps:M,...w}=o,_={...o,disableEscapeKeyDown:S,fullScreen:A,fullWidth:m,maxWidth:x,scroll:y},E=vt(_),v=p.useRef(),B=Q=>{v.current=Q.target===Q.currentTarget},Y=Q=>{W&&W(Q),v.current&&(v.current=null,C&&C(Q),z&&z(Q,"backdropClick"))},ie=ft(s),le=p.useMemo(()=>({titleId:ie}),[ie]),ce={transition:b,...g},ue={transition:M,paper:h,backdrop:u,...F},Z={slots:ce,slotProps:ue},[k,P]=oe("root",{elementType:It,shouldForwardComponentProp:!0,externalForwardedProps:Z,ownerState:_,className:re(E.root,O),ref:i}),[U,X]=oe("backdrop",{elementType:Mt,shouldForwardComponentProp:!0,externalForwardedProps:Z,ownerState:_}),[qe,Qe]=oe("paper",{elementType:Nt,shouldForwardComponentProp:!0,externalForwardedProps:Z,ownerState:_,className:re(E.paper,h.className)}),[et,tt]=oe("container",{elementType:wt,externalForwardedProps:Z,ownerState:_,className:re(E.container)}),[rt,it]=oe("transition",{elementType:be,externalForwardedProps:Z,ownerState:_,additionalProps:{appear:!0,in:G,timeout:I,role:"presentation"}});return R.jsx(k,{closeAfterTransition:!0,slots:{backdrop:U},slotProps:{backdrop:{transitionDuration:I,as:L,...X}},disableEscapeKeyDown:S,onClose:z,open:G,onClick:Y,...P,...w,children:R.jsx(rt,{...it,children:R.jsx(et,{onMouseDown:B,...tt,children:R.jsx(qe,{as:d,elevation:24,role:"dialog","aria-describedby":l,"aria-labelledby":ie,"aria-modal":c,...Qe,children:R.jsx(He.Provider,{value:le,children:f})})})})})});function kt(r){return Ae("MuiDialogContent",r)}de("MuiDialogContent",["root","dividers"]);function jt(r){return Ae("MuiDialogTitle",r)}const Pt=de("MuiDialogTitle",["root"]),Dt=r=>{const{classes:i,dividers:o}=r;return Oe({root:["root",o&&"dividers"]},kt,i)},$t=q("div",{name:"MuiDialogContent",slot:"Root",overridesResolver:(r,i)=>{const{ownerState:o}=r;return[i.root,o.dividers&&i.dividers]}})(Fe(({theme:r})=>({flex:"1 1 auto",WebkitOverflowScrolling:"touch",overflowY:"auto",padding:"20px 24px",variants:[{props:({ownerState:i})=>i.dividers,style:{padding:"16px 24px",borderTop:`1px solid ${(r.vars||r).palette.divider}`,borderBottom:`1px solid ${(r.vars||r).palette.divider}`}},{props:({ownerState:i})=>!i.dividers,style:{[`.${Pt.root} + &`]:{paddingTop:0}}}]}))),Ut=p.forwardRef(function(r,i){const o=Le({props:r,name:"MuiDialogContent"}),{className:n,dividers:a=!1,...l}=o,s={...o,dividers:a},c=Dt(s);return R.jsx($t,{className:re(c.root,n),ownerState:s,ref:i,...l})}),Ht=r=>{const{classes:i}=r;return Oe({root:["root"]},jt,i)},_t=q(Tt,{name:"MuiDialogTitle",slot:"Root",overridesResolver:(r,i)=>i.root})({padding:"16px 24px",flex:"0 0 auto"}),Bt=p.forwardRef(function(r,i){const o=Le({props:r,name:"MuiDialogTitle"}),{className:n,id:a,...l}=o,s=o,c=Ht(s),{titleId:L=a}=p.useContext(He);return R.jsx(_t,{component:"h2",className:re(c.root,n),ownerState:s,ref:i,variant:"h6",id:a??L,...l})}),e={FLOOR:"floor",GRASS:"grass",WATER:"water"},t={DOOR:"door",PUZZLE_MAKER:"puzzle_maker",VORBITER:"vorbiter",TIME_TRAVELERS:"time_travelers",BOOT_HILL:"boot_hill",MERCHCAST:"merchcast",RESUME:"resume",SKILLS:"skills",SKIP:"skip",PROJECTS:"projects",LINKEDIN:"linkedin",TWITTER:"twitter",GITHUB:"github",WALL:"wall",TREE:"tree",MOUNTAIN:"mountain",ART:"art"},H={PLAYER:"player"},We=r=>r===t.WALL||r===t.TREE||r===t.MOUNTAIN,N={mainHall:{title:"",description:"",mapDefinition:[[[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.LINKEDIN],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS,t.PROJECTS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.GITHUB],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN]]],startPosition:{x:3,y:5}},projectsCastle:{mapDefinition:[[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.MERCHCAST],[e.FLOOR],[e.FLOOR,t.BOOT_HILL],[e.FLOOR,t.WALL],[e.FLOOR,t.PUZZLE_MAKER],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.TIME_TRAVELERS],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.DOOR],[e.FLOOR],[e.FLOOR,t.ART],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.RESUME],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.SKILLS],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.VORBITER],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]]],startPosition:{x:3,y:4},title:"Projects Castle",description:"Explore the various chambers to discover different projects."}};Object.entries(N).forEach(([r,i])=>{if(!i.mapDefinition||!Array.isArray(i.mapDefinition))throw new Error(`Invalid map definition for ${r}`);if(!i.startPosition||typeof i.startPosition.x!="number"||typeof i.startPosition.y!="number")throw new Error(`Invalid start position for ${r}`)});console.log("Map configurations validated successfully");console.log("Available maps:",Object.keys(N));const xe={[t.DOOR]:"🚪",[t.PUZZLE_MAKER]:"🧩",[t.VORBITER]:"🌍",[t.TIME_TRAVELERS]:"⏳",[t.BOOT_HILL]:"👢",[t.MERCHCAST]:"🌐",[t.RESUME]:"📜",[t.SKILLS]:"📚",[t.SKIP]:"🎮",[t.ART]:"🎨",[t.PROJECTS]:"🏰",[t.LINKEDIN]:"💼",[t.GITHUB]:"💻",[t.WALL]:"⬛",[t.TREE]:"🌳",[t.MOUNTAIN]:"⛰️",[H.PLAYER]:"🧙‍♂️"},zt=24,Kt=T.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${r=>r.theme.background};
  overflow: hidden;
`,Yt=T.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow: hidden;
  padding: 20px;
`,Vt=T.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background: ${r=>r.theme.background};
  border: 2px solid ${r=>r.theme.primary};
  border-radius: 8px;
  box-shadow: 0 0 20px ${r=>r.theme.primary}33;
  padding: 0;
  width: fit-content;
  height: fit-content;
  margin-top: ${zt}px;
`,Jt=T.div`
  display: flex;
  width: fit-content;
  justify-content: flex-start;
`,Zt=T.div`
  position: relative;
  width: 96px;
  aspect-ratio: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${r=>{switch(r.$cell){case"grass":return"#62A362";case"water":return"#5A96B0";case"floor":return"#9F8662";default:return r.theme.background}}};
  border: 1px solid ${r=>r.theme.primary}33;
  transition: all 0.2s ease;
  /* Cursor is now set dynamically via inline style */
  flex-shrink: 0;

  ${r=>r.$isPath&&`
    background: ${r.theme.primary}33;
    border-color: ${r.theme.primary};
    box-shadow: inset 0 0 10px ${r.theme.primary}66;
  `}

  @media (max-width: 768px) {
    width: 64px;
  }

  @media (max-width: 480px) {
    width: 48px;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 2px solid transparent;
    border-radius: 4px;
    transition: all 0.2s ease;
    pointer-events: none;
  }

  &:hover::after {
    border-color: ${r=>r.theme.primary};
    background: ${r=>r.theme.primary}33;
  }

  ${r=>r.$isWall&&`
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${r.theme.primary}33;
      pointer-events: none;
    }
  `}

  ${r=>r.$isInteractable&&`
    &::after {
      border-color: ${r.theme.primary};
      background: ${r.theme.primary}33;
      box-shadow: inset 0 0 10px ${r.theme.primary};
    }
  `}

  ${r=>r.$isSpecialInteraction&&`
    &::after {
      border-color: gold;
      background: rgba(255, 215, 0, 0.2);
      box-shadow: inset 0 0 10px gold;
    }
    
    &:hover::after {
      border-color: gold;
      background: rgba(255, 215, 0, 0.3);
    }
  `}

  span {
    font-size: 97px;
    line-height: 1;
    pointer-events: none;

    @media (max-width: 768px) {
      font-size: 65px;
    }

    @media (max-width: 480px) {
      font-size: 49px;
    }
  }

  span[data-type="player"] {
    position: absolute;
    transition: transform 0.1s linear;
    transform: translate(${r=>r.$playerOffsetX||0}px, ${r=>r.$playerOffsetY||0}px);
  }
`,Me=T.div`
  position: absolute;
  ${r=>r.$position==="top-left"&&`
    top: 8rem;
    left: 2rem;
    opacity: ${r.$visible?1:0};
    pointer-events: ${r.$visible?"auto":"none"};
    transition: opacity 0.2s ease;
  `}
  ${r=>r.$position==="top-right"&&`
    top: 8rem;
    right: 2rem;
  `}
  ${r=>r.$position==="bottom-left"&&`
    bottom: 8rem;
    left: 2rem;
  `}
  ${r=>r.$position==="bottom-right"&&`
    bottom: 1rem;
    right: 1rem;
  `}
  z-index: 10;
  max-width: 300px;
  border-radius: 8px;
  background: ${r=>`${r.theme.background}88`};
  backdrop-filter: blur(4px);

  @media (max-width: 768px) {
    display: none;
  }
`;T.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 250px;
  border-radius: 8px;
  background: ${r=>`${r.theme.background}33`};
  backdrop-filter: blur(4px);
`;const ve=T.div`
  top: 10px;
  position: relative;
  padding: 1rem;
  p {
    padding: 0.5rem;
    color: ${r=>r.theme.text};
  }
  ${r=>r.$scrollable&&`
    max-height: 400px;
    overflow-y: auto;
  `}
`,Xt=T.h2`
  margin: 0;
  padding: 1rem;
  color: ${r=>r.theme.primary};
  font-size: 1.5rem;
  background: ${r=>`${r.theme.background}B3`};
  border-radius: 8px 8px 0 0;
`,qt=T.h3`
  margin: 0;
  padding: 0.75rem 1.5rem;
  color: ${r=>r.theme.primary};
  font-size: 1.2rem;
  background: ${r=>`${r.theme.background}B3`};
`,Qt=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: ${r=>r.$isSelected?`${r.theme.primary}55`:"transparent"};
  border-left: ${r=>r.$isSelected?`3px solid ${r.theme.primary}`:"3px solid transparent"};
  transform: ${r=>r.$isSelected?"translateX(5px)":"none"};

  &:hover {
    background-color: ${r=>r.$isSelected?`${r.theme.primary}55`:`${r.theme.primary}33`};
    transform: translateX(5px);
  }

  .emoji {
    font-size: 1.2rem;
    margin-left: 0.5rem;
  }

  .description {
    flex: 1;
    margin-right: 0.5rem;
    font-weight: ${r=>r.$isSelected?"bold":"normal"};
  }
`,er=T.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  padding: 0.5rem 1rem;
  text-align: center;
  border-radius: 4px;
  background: ${r=>`${r.theme.background}33`};
  backdrop-filter: blur(4px);
  color: ${r=>r.theme.text};
  font-weight: ${r=>r.$isInteractable?"bold":"normal"};
`,_e={[t.ABOUT]:{title:"About Me Scroll",description:"Discover the tale of a developer's journey through the realms of game design and programming.",action:"/about"},[t.PORTFOLIO]:{title:"Project Artifacts",description:"A collection of magical creations and digital enchantments.",action:"/portfolio"},[t.CONTACT]:{title:"Message Shrine",description:"Send a message across the digital realm.",action:"/contact"},[t.PROJECTS]:{title:"Project Castle",description:"Explore the fortress of completed quests and ongoing adventures."},[t.RESUME]:{title:"Resume",description:"Explore professional experience and education."},[t.SKILLS]:{title:"Skills",description:"Explore technical and creative skills."},[t.GITHUB]:{title:"GitHub Portal",description:"Enter the repository of source code mysteries.",action:"https://github.com/parkercast"},[t.LINKEDIN]:{title:"LinkedIn Network",description:"Connect with fellow adventurers in the professional realm.",action:"https://www.linkedin.com/in/parker-crane-a1ab7162/"},[t.BLOG]:{title:"Blog Library",description:"Ancient texts and modern thoughts combined.",action:"/blog"},[t.DOOR]:{title:"Return Door",description:"Return to the main hall."},[H.PLAYER]:{title:"You",description:"Your character in this realm."},[t.WALL]:{title:"Wall",description:"A solid barrier."}},$=r=>Array.isArray(r)?r:[r],Se=(r,i)=>$(r).includes(i),V=r=>{switch(r){case t.PUZZLE_MAKER:return{title:"Puzzle Maker",description:"A tacticsal puzzle game featuring user generated level creation. Click to explore the project."};case t.VORBITER:return{title:"Vorbiter",description:"An orbital mechanics simulation game. Click to learn more about the project."};case t.TIME_TRAVELERS:return{title:"Time Travelers",description:"A time-bending adventure game. Click to discover the project details."};case t.BOOT_HILL:return{title:"Boot Hill",description:"A campaign management application for tabletop role-playing."};case t.MERCHCAST:return{title:"Merchcast",description:"A commerce platform for independent vendors and creators."};case t.RESUME:case t.SKILLS:return _e[r];case t.SKIP:return{title:"Skip",description:"A minimalist platformer game focused on precise movement and timing."};case t.ART:return{title:"Art Portfolio",description:"A collection of Art pieces showcasing various styles and techniques. Click to view the artwork."};case t.LINKEDIN:return{title:"LinkedIn",description:"My linked in profile."};case t.GITHUB:return{title:"GitHub",description:"My GitHub profile."};case t.PROJECTS:return{title:"Projects",description:"A collection of projects showcasing various styles and techniques. Click to view the projects."};default:return null}},tr=r=>{if(!r||!Array.isArray(r))return console.error("Invalid map definition provided to extractUniqueObjectsFromMap"),new Set;const i=new Set;return r.forEach(o=>{o.forEach(n=>{const a=$(n);if(a.length>1)for(let l=1;l<a.length;l++)i.add(a[l])})}),i},rr=(r,i)=>{if(!r||!Array.isArray(r)||!i)return console.error("Invalid parameters provided to findObjectPositionOnMap"),null;for(let o=0;o<r.length;o++){const n=r[o];for(let a=0;a<n.length;a++){const l=n[a];if($(l).includes(i))return{x:a,y:o}}}return null},Ie=(r,i,o,n)=>Math.abs(o-r)+Math.abs(n-i),we=(r,i,o,n,a=null)=>({x:r,y:i,g:o,h:n,f:o+n,parent:a}),ir=(r,i,o,n)=>r>=0&&r<o&&i>=0&&i<n,or=(r,i,o,n={})=>{var a;const{impassableObjects:l=["wall","tree","mountain"]}=n;if(!ir(i,o,r[0].length,r.length))return!1;const s=(a=r[o])==null?void 0:a[i];return s==null?!1:!(Array.isArray(s)?s:[s]).some(c=>l.includes(c))},nr=(r,i)=>[{x:r+1,y:i},{x:r-1,y:i},{x:r,y:i+1},{x:r,y:i-1}],ar=r=>{const i=[];let o=r;for(;o;)i.unshift({x:o.x,y:o.y}),o=o.parent;return i},Be=(r,i,o,n,a,l={})=>{const s=new Set,c=new Set,L=new Map,u=we(i,o,0,Ie(i,o,n,a));for(s.add(`${i},${o}`),L.set(`${i},${o}`,u);s.size>0;){let f=null,O=1/0;for(const A of s){const m=L.get(A);m.f<O&&(O=m.f,f=A)}const S=L.get(f);if(S.x===n&&S.y===a)return ar(S);s.delete(f),c.add(f);for(const A of nr(S.x,S.y)){const m=`${A.x},${A.y}`;if(c.has(m)||!or(r,A.x,A.y,l))continue;const x=S.g+1,C=Ie(A.x,A.y,n,a);let W=L.get(m);W?x<W.g&&(W.g=x,W.f=x+C,W.parent=S):(W=we(A.x,A.y,x,C,S),L.set(m,W),s.add(m))}}return null},D={STRENGTH:"strength",DEXTERITY:"dexterity",CONSTITUTION:"constitution",INTELLIGENCE:"intelligence",WISDOM:"wisdom",CHARISMA:"charisma"},Ee=[0,300,900,2700,6500,14e3,23e3,34e3,48e3,64e3,85e3,1e5,12e4,14e4,165e3,195e3,225e3,265e3,305e3,355e3],ae={FIGHTER:{name:"Fighter",primaryAbility:D.STRENGTH,hitDie:10,savingThrows:[D.STRENGTH,D.CONSTITUTION],features:{1:["Fighting Style","Second Wind"],2:["Action Surge (one use)"],3:["Martial Archetype"],4:["Ability Score Improvement"],5:["Extra Attack"],6:["Ability Score Improvement"],7:["Martial Archetype feature"],8:["Ability Score Improvement"],9:["Indomitable (one use)"],10:["Martial Archetype feature"],11:["Extra Attack (2)"],12:["Ability Score Improvement"],13:["Indomitable (two uses)"],14:["Ability Score Improvement"],15:["Martial Archetype feature"],16:["Ability Score Improvement"],17:["Action Surge (two uses)","Indomitable (three uses)"],18:["Martial Archetype feature"],19:["Ability Score Improvement"],20:["Extra Attack (3)"]}},WIZARD:{name:"Wizard",primaryAbility:D.INTELLIGENCE,hitDie:6,savingThrows:[D.INTELLIGENCE,D.WISDOM],features:{1:["Spellcasting","Arcane Recovery"],2:["Arcane Tradition"],3:["Cantrip Formulas"],4:["Ability Score Improvement"],5:[],6:["Arcane Tradition feature"],7:[],8:["Ability Score Improvement"],9:[],10:["Arcane Tradition feature"],11:[],12:["Ability Score Improvement"],13:[],14:["Arcane Tradition feature"],15:[],16:["Ability Score Improvement"],17:[],18:["Spell Mastery"],19:["Ability Score Improvement"],20:["Signature Spells"]}},ROGUE:{name:"Rogue",primaryAbility:D.DEXTERITY,hitDie:8,savingThrows:[D.DEXTERITY,D.INTELLIGENCE],features:{1:["Expertise","Sneak Attack","Thieves' Cant"],2:["Cunning Action"],3:["Roguish Archetype"],4:["Ability Score Improvement"],5:["Uncanny Dodge"],6:["Expertise"],7:["Evasion"],8:["Ability Score Improvement"],9:["Roguish Archetype feature"],10:["Ability Score Improvement"],11:["Reliable Talent"],12:["Ability Score Improvement"],13:["Roguish Archetype feature"],14:["Blindsense"],15:["Slippery Mind"],16:["Ability Score Improvement"],17:["Roguish Archetype feature"],18:["Elusive"],19:["Ability Score Improvement"],20:["Stroke of Luck"]}}},sr=r=>Math.floor((r-10)/2),ge=(r,i,o)=>{const n=sr(o),a=ae[r].hitDie;let l=a+n;if(i>1){const s=Math.floor(a/2)+1;l+=(i-1)*(s+n)}return l},Ne=r=>{for(let i=Ee.length-1;i>=0;i--)if(r>=Ee[i])return i+1;return 1},lr=r=>r>=20?null:Ee[r];class cr{constructor({x:i,y:o,type:n="player",characterClass:a="FIGHTER",name:l="Adventurer",abilityScores:s={[D.STRENGTH]:15,[D.DEXTERITY]:14,[D.CONSTITUTION]:13,[D.INTELLIGENCE]:12,[D.WISDOM]:10,[D.CHARISMA]:8},maxHealth:c=0,currentHealth:L=0,experience:u=0,level:f=1,features:O=[],isPlayerControlled:S=!1}){this.x=i,this.y=o,this.type=n,this.name=l,this.characterClass=a,this.abilityScores={...s},this.features=[...O],O.length===0&&ae[a]&&(this.features=[...ae[a].features[1]||[]]),c===0?this.maxHealth=ge(a,f,s[D.CONSTITUTION]):this.maxHealth=c,this.currentHealth=L===0?this.maxHealth:L,this.experience=u,this.level=f;const A=Ne(u);A>this.level&&(this.level=A),this.isPlayerControlled=S,this.isAnimating=!1,this.currentPath=null,this.currentPathIndex=0,this.offset={x:0,y:0}}moveTo(i,o,n,a){if(this.isAnimating)return!1;const l=Be(n,this.x,this.y,i,o);return l?(this.startMovement(l,n,a),!0):!1}startMovement(i,o,n){this.isAnimating=!0,this.currentPath=i,this.currentPathIndex=0,this.offset={x:0,y:0},this.animateStep(i,o,n)}animateStep(i,o,n){if(this.currentPathIndex<i.length-1){const a=i[this.currentPathIndex],l=i[this.currentPathIndex+1],s=l.x-a.x,c=l.y-a.y;this.offset={x:s,y:c},setTimeout(()=>{this.x=l.x,this.y=l.y,this.currentPathIndex++,this.offset={x:0,y:0},n(this.x,this.y),this.animateStep(i,o,n)},100)}else this.isAnimating=!1,this.currentPath=null,this.currentPathIndex=0,this.offset={x:0,y:0}}getAnimationOffset(){return this.offset}isCurrentlyAnimating(){return this.isAnimating}getPosition(){return{x:this.x,y:this.y}}setPosition(i,o){this.x=i,this.y=o}takeDamage(i){return this.currentHealth=Math.max(0,this.currentHealth-i),this.currentHealth<=0}heal(i){this.currentHealth=Math.min(this.maxHealth,this.currentHealth+i)}addExperience(i){var o;const n=this.level;this.experience+=i;const a=Ne(this.experience);if(a>n){this.level=a;let l=[];for(let c=n+1;c<=a;c++)(o=ae[this.characterClass])!=null&&o.features[c]&&(l=[...l,...ae[this.characterClass].features[c]]);this.features=[...this.features,...l];const s=this.maxHealth;return this.maxHealth=ge(this.characterClass,a,this.abilityScores[D.CONSTITUTION]),this.currentHealth=this.maxHealth,{previousLevel:n,newLevel:a,newFeatures:l,hitPointsGained:this.maxHealth-s}}return null}increaseAbilityScore(i,o=1){if(this.abilityScores[i]&&(this.abilityScores[i]=Math.min(20,this.abilityScores[i]+o),i===D.CONSTITUTION)){const n=this.maxHealth;this.maxHealth=ge(this.characterClass,this.level,this.abilityScores[D.CONSTITUTION]),this.currentHealth+=this.maxHealth-n}}getCharacterData(){return{name:this.name,class:this.characterClass,level:this.level,xp:this.experience,abilityScores:{...this.abilityScores},hitPoints:this.currentHealth,maxHitPoints:this.maxHealth,features:[...this.features]}}updateFromCharacterData(i){i&&(this.name=i.name||this.name,this.characterClass=i.class||this.characterClass,this.level=i.level||this.level,this.experience=i.xp||this.experience,i.abilityScores&&(this.abilityScores={...i.abilityScores}),this.currentHealth=i.hitPoints||this.currentHealth,this.maxHealth=i.maxHitPoints||this.maxHealth,i.features&&(this.features=[...i.features]))}getNextLevelXP(){return lr(this.level)}}const Rr=32,Ce=6,Sr=200,fe={width:25,height:25},K={width:4,height:4},Lr=48,Or=({map:r,playerPos:i,canInteract:o,onCellClick:n})=>{const[a,l]=p.useState(fe),[s,c]=p.useState(Rr),L=p.useRef(null),[u,f]=p.useState(!1);L.current||(L.current=new cr({x:i.x,y:i.y,type:"player",isPlayerControlled:!0})),p.useEffect(()=>{L.current&&(L.current.setPosition(i.x,i.y),console.log("Updated player position to:",i))},[i]),p.useEffect(()=>{if(r&&i){let d;i.y>=0&&i.y<r.length&&i.x>=0&&i.x<r[0].length?d=r[i.y][i.x]:d=getEmptyCell();const h=$(d),y=h.some(g=>[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.RESUME,t.SKILLS,t.SKIP,t.ART,t.PROJECTS,t.DOOR].includes(g));f(y),y&&console.log("Player is on an interactable tile:",h)}},[i,r]),p.useEffect(()=>{const d=()=>{const h=window.innerWidth,y=window.innerHeight,g=h/y,F=h-40,b=y-Lr-40;let I;g>1?I=Math.floor(b/a.height):I=Math.floor(F/a.width),I=Math.min(Math.max(I,Ce),Sr);let M,w;const _=r[0].length,E=r.length,v=Math.min(fe.width,_),B=Math.min(fe.height,E);if(g>1){const Y=Math.min(Math.floor(F/Ce),v);M=Math.min(Y,v),M=Math.max(M,K.width),w=Math.min(Math.max(Math.floor(M/g),K.height),B)}else w=Math.min(Math.max(Math.floor(B*(1/g)),K.height),B),M=Math.min(Math.max(Math.floor(w*g),K.width),v);(M<K.width||w<K.height)&&(console.warn("Invalid viewport dimensions detected:",{width:M,height:w,minWidth:K.width,minHeight:K.height}),M=K.width,w=K.height),l({width:M,height:w}),c(I)};return d(),window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]);const O=Math.floor(a.width/2),S=Math.floor(a.height/2);let A=i.x,m=i.y;m<S&&(m=S);const x=A-O,C=m-S;x+a.width,C+a.height;const W=(d,h,y)=>{if(y>=0&&y<d.length&&h>=0&&h<d[0].length)return d[y][h];const g=Math.max(0,Math.min(h,d[0].length-1)),F=Math.max(0,Math.min(y,d.length-1));return d[F][g]},z=Array(a.height).fill(null).map((d,h)=>Array(a.width).fill(null).map((y,g)=>W(r,g+x,h+C))),G=(d,h)=>{const y=d+x,g=h+C;console.log("Cell clicked at:",{mapX:y,mapY:g,playerPos:i});const F=y===i.x&&g===i.y;if(console.log("Is player position:",F,"playerOnInteractableTile:",u),F&&u){console.log("Clicked on player's position with interactable content");const b=W(r,y,g),I=$(b);console.log("Player cell types:",I),n(y,g);const M=new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,cancelable:!0});window.dispatchEvent(M);return}L.current.isCurrentlyAnimating()||(console.log("Cell clicked for movement:",{x:y,y:g,cell:W(r,y,g)}),L.current.moveTo(y,g,r,(b,I)=>{console.log("Player moved to:",{newX:b,newY:I}),n(b,I)}))};return R.jsx(Yt,{children:R.jsx(Vt,{$cellSize:s,children:z.map((d,h)=>R.jsx(Jt,{children:d.map((y,g)=>{const F=$(y),b=F.some(v=>v===t.WALL||v===t.TREE||v===t.MOUNTAIN),I=g+x===i.x&&h+C===i.y,M=L.current.getAnimationOffset(),w=F.includes(t.PROJECTS)||F.includes(t.DOOR),_=o&&I&&u,E=I&&u?"pointer":b?"not-allowed":"pointer";return R.jsx(Zt,{$cell:F[0],$isWall:b,$isInteractable:_,$isSpecialInteraction:w,onClick:()=>G(g,h),style:{cursor:E},children:F.map((v,B)=>v===t.EMPTY||!xe[v]?null:R.jsx("span",{"data-type":v,style:{position:v===H.PLAYER?"absolute":"static",zIndex:v===H.PLAYER?2:1,pointerEvents:"none",transform:v===H.PLAYER&&I?`translate(${M.x*s}px, ${M.y*s}px)`:"none"},children:xe[v]},B))},`${h}-${g}`)})},h))})})},Ar=({selectedLocation:r,canInteract:i,statusMessage:o,mapConfig:n,EMOJI_DEFINITIONS:a,onCellClick:l})=>{var s,c;const L=p.useMemo(()=>tr(n.mapDefinition),[n.mapDefinition]),u=p.useMemo(()=>{const O=n.title==="Projects Castle";return Object.entries(a).filter(([S])=>S===H.PLAYER?!1:S===t.DOOR?O:(V(S)||S!==t.EMPTY&&S!==t.WALL&&S!=t.MOUNTAIN&&S!=t.TREE)&&L.has(S)).sort((S,A)=>{const[m]=S,[x]=A;if(m===t.DOOR)return-1;if(x===t.DOOR)return 1;const C=!!V(m),W=!!V(x);return C&&!W?-1:!C&&W?1:m.localeCompare(x)})},[a,L,n.title]),f=O=>{if(!l||!n.mapDefinition)return;const S=rr(n.mapDefinition,O);S?(l(S.x,S.y),console.log(`Legend click: Navigating to ${O} at position (${S.x}, ${S.y})`)):console.warn(`Object of type ${O} not found on the map`)};return R.jsxs(R.Fragment,{children:[R.jsx(Me,{$position:"top-left",$visible:!!r,children:R.jsx(ve,{children:r?R.jsxs(R.Fragment,{children:[R.jsx(qt,{children:r===t.DOOR?"Return to Main Hall":((s=V(r))==null?void 0:s.title)||"Interactive Location"}),R.jsx("p",{children:r===t.DOOR?"Press Enter to go back to the main hall":((c=V(r))==null?void 0:c.description)||"No description available"}),i&&R.jsx("p",{style:{color:O=>O.theme.primary,marginTop:"1rem",textAlign:"left",fontWeight:"bold"},children:"Press Enter to interact"})]}):R.jsx("p",{children:n.description})})}),R.jsx(Me,{$position:"top-right",children:R.jsxs(ve,{$scrollable:!0,style:{height:"100%"},children:[R.jsx(Xt,{children:"Legend"}),u.map(([O,S])=>{const A=V(O),m=O===r;return R.jsxs(Qt,{onClick:()=>f(O),title:`Click to find ${O===t.DOOR?"Return to Main Hall":(A==null?void 0:A.title)||"this location"}`,$isSelected:m,children:[R.jsx("span",{className:"description",children:O===t.DOOR?"Return to Main Hall":(A==null?void 0:A.title)||"Interactive Location"}),R.jsx("span",{className:"emoji",children:S})]},O)})]})}),o&&R.jsx(er,{$isInteractable:i,children:o})]})},dr=({playerPos:r,map:i,handleCellClick:o,canInteract:n,selectedLocation:a,handleInteraction:l,onCloseDialog:s,isDialogOpen:c,onManualAction:L})=>{const u=p.useCallback((S,A)=>{if(c)return;L==null||L();const m=r.x+S,x=r.y+A;x<0||x>=i.length||m<0||m>=i[x].length||$(i[x][m]).some(C=>[t.WALL,t.TREE,t.MOUNTAIN].includes(C))||o(m,x)},[c,r,i,o,L]),f=p.useCallback(()=>{L==null||L(),!c&&n&&a&&l(a)},[c,n,a,l,L]),O=p.useCallback(S=>{if(c){S.key==="Escape"&&s();return}if(!(S.target instanceof Element&&(S.target.closest('input, textarea, select, [contenteditable="true"], [role="menu"]')||(S.key==="Enter"||S.key===" ")&&S.target.closest("button, a")))){if(S.key==="Escape"){L==null||L();return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S.key)){S.preventDefault();const A={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[S.key];u(...A)}(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),console.log("Interaction key pressed, canInteract:",n,"selectedLocation:",a),S.key===" "?(console.log("Space key pressed, triggering interaction with current cell"),L==null||L(),o(r.x,r.y)):f())}},[r,o,n,a,f,u,s,c,L]);return p.useEffect(()=>(window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)),[O]),{move:u,interact:f}},hr=(r,i)=>{const o=p.useRef(null),n=p.useRef(r.mapKey),[a,l]=p.useState(()=>{const G=r.mapDefinition.map(h=>h.map(y=>Array.isArray(y)?[...y]:y)),d=G[r.startPosition.y][r.startPosition.x];return G[r.startPosition.y][r.startPosition.x]=Array.isArray(d)?[...d,H.PLAYER]:[d,H.PLAYER],o.current=r.mapDefinition,G}),[s,c]=p.useState(r.startPosition),[L,u]=p.useState(null),[f,O]=p.useState(!1),[S,A]=p.useState("Use arrow keys to move, Enter to interact"),m=p.useCallback((G,d)=>$(G).find(h=>d.includes(h)),[]),x=p.useCallback((G,d,h=a)=>{if(d<0||d>=h.length||G<0||G>=h[d].length)return null;const y=h[d][G],g=m(y,Object.keys(i).filter(b=>b!==H.PLAYER&&b!==t.WALL&&b!=="undefined"));if(g)return O(!0),u(g),g;const F=m(y,[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.SKIP,t.PROJECTS,t.ART]);return F?(O(!0),u(F),F):Se(y,t.DOOR)?(console.log("Door detected at position",G,d),O(!0),u(t.DOOR),t.DOOR):Se(y,t.PROJECTS)?(console.log("Projects castle entrance detected at position",G,d),O(!0),u(t.PROJECTS),t.PROJECTS):null},[a,m,i]),C=p.useCallback((G,d)=>{const h=a.map(F=>F.map(b=>Array.isArray(b)?[...b]:b)),y=h[s.y][s.x];h[s.y][s.x]=$(y).filter(F=>F!==H.PLAYER);const g=h[d][G];h[d][G]=Array.isArray(g)?[...g,H.PLAYER]:[g,H.PLAYER],$(h[d][G]).filter(F=>F!==H.PLAYER).length===1&&(u(null),O(!1)),l(h),c({x:G,y:d})},[a,s]),W=p.useCallback((G,d)=>{if(G===s.x&&d===s.y)return x(G,d);const h=a[d][G];if($(h).some(g=>g===t.WALL||g===t.TREE||g===t.MOUNTAIN))return O(!1),u(null),null;const y=x(G,d);return C(G,d),y},[a,s,C,x]),z=(G,d)=>{if(!G||!d||G.length!==d.length)return!0;for(let h=0;h<d.length;h++){if(G[h].length!==d[h].length)return!0;for(let y=0;y<d[h].length;y++){const g=G[h][y],F=d[h][y],b=$(g).filter(M=>M!==H.PLAYER),I=$(F).filter(M=>M!==H.PLAYER);if(b.length!==I.length)return!0;for(let M=0;M<I.length;M++)if(b[M]!==I[M])return!0}}return!1};return p.useEffect(()=>{const G=n.current!==r.mapKey;if(!G&&!z(o.current,r.mapDefinition))return;o.current=r.mapDefinition.map(g=>[...g]),n.current=r.mapKey;const d=r.mapDefinition.map(g=>g.map(F=>Array.isArray(F)?[...F]:F)).map(g=>[...g]);for(let g=0;g<d.length;g++)for(let F=0;F<d[g].length;F++)d[g][F]=$(d[g][F]).filter(b=>b!==H.PLAYER);const h=G||s.y<0||s.y>=d.length||s.x<0||s.x>=d[s.y].length?r.startPosition:s,y=d[h.y][h.x];d[h.y][h.x]=[...$(y),H.PLAYER],l(d),h!==s&&c(h),u(null),O(!1),x(h.x,h.y,d)},[r,s,x]),{map:a,playerPos:s,selectedLocation:L,setSelectedLocation:u,canInteract:f,setCanInteract:O,statusMessage:S,setStatusMessage:A,handleCellClick:W,movePlayer:C,getInteractiveContent:m,checkForInteractables:x}},pr=T.div`
  position: absolute;
  inset: 32px 0 0;
  z-index: 10;
  pointer-events: none;
  color: #172a2b;

  button { pointer-events: auto; font: inherit; cursor: pointer; }
`,ur=T.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  max-width: min(360px, calc(100% - 2rem));
  padding: 0.75rem 1rem;
  background: #f5f4edee;
  border: 1px solid #293e3d;
  font-size: 0.9rem;
  line-height: 1.4;

  p { margin: 0.3rem 0; }
`,ne=T.button`
  border: 1px solid #293e3d;
  border-radius: 2px;
  background: #f5f4ed;
  color: #172a2b;
  padding: 0.4rem 0.65rem;

  &:hover:not(:disabled) { background: #d7e1d4; }
  &:focus-visible { outline: 3px solid #315e79; outline-offset: 2px; }
  &:disabled { opacity: 0.5; cursor: default; }
`,mr=T.div`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  align-items: end;
  gap: 0.75rem;
`,gr=T.div`
  display: grid;
  grid-template-columns: repeat(3, 44px);
  grid-template-rows: repeat(2, 44px);
  gap: 3px;
  button { padding: 0; }
  button:first-child { grid-column: 2; grid-row: 1; }
  button:nth-child(2) { grid-column: 1; grid-row: 2; }
  button:nth-child(3) { grid-column: 2; grid-row: 2; }
  button:nth-child(4) { grid-column: 3; grid-row: 2; }
`;function fr({view:r,onChangeView:i,move:o,interact:n,canInteract:a,location:l,error:s,assetError:c}){return R.jsxs(pr,{children:[l&&R.jsxs(ur,{children:[r==="3d"&&R.jsx("p",{"aria-live":"polite",children:l||""}),s&&R.jsx("p",{role:"alert",children:s}),r==="3d"&&c&&R.jsx("p",{role:"alert",children:c})]}),R.jsxs(mr,{"aria-label":"Game controls",children:[R.jsx(ne,{type:"button",onClick:n,disabled:!a,children:"Interact"}),R.jsxs(gr,{children:[R.jsx(ne,{type:"button","aria-label":"Move up",onClick:()=>o(0,-1),children:"↑"}),R.jsx(ne,{type:"button","aria-label":"Move left",onClick:()=>o(-1,0),children:"←"}),R.jsx(ne,{type:"button","aria-label":"Move down",onClick:()=>o(0,1),children:"↓"}),R.jsx(ne,{type:"button","aria-label":"Move right",onClick:()=>o(1,0),children:"→"})]})]})]})}const yr=180,xr=({map:r,mapDefinition:i,mapKey:o,playerPos:n,handleCellClick:a,enabled:l})=>{const[s,c]=p.useState(null),[L,u]=p.useState(""),f=p.useCallback(()=>{c(null),u("")},[]),O=p.useCallback((S,A)=>{if(!l)return;if(c(null),!Number.isInteger(S)||!Number.isInteger(A)||!r[A]||!r[A][S]||$(r[A][S]).some(We)){u("That destination is blocked.");return}const m=Be(r,n.x,n.y,S,A);if(!m){u("No path to that destination.");return}u(""),m.length>1&&c({steps:m.slice(1),mapKey:o,mapDefinition:i})},[l,r,i,o,n]);return p.useEffect(()=>{var S;if(!s||!l||s.mapKey!==o||s.mapDefinition!==i)return;const A=s.steps[0];if(!A||Math.abs(A.x-n.x)+Math.abs(A.y-n.y)!==1||!((S=r[A.y])!=null&&S[A.x])||$(r[A.y][A.x]).some(We))return;const m=setTimeout(()=>{a(A.x,A.y),c(s.steps.length>1?{...s,steps:s.steps.slice(1)}:null)},yr);return()=>clearTimeout(m)},[s,l,o,i,r,n,a]),p.useEffect(()=>{c(null),u("")},[l,o,i]),{navigateTo:O,cancel:f,message:L}},Er=p.lazy(()=>At(()=>dt(()=>import("./GameMap3D-4NdMDGDG-bffFc5h3.js"),__vite__mapDeps([0,1])),Ue([0,1])));class Gr extends Ot.Component{constructor(i){super(i),this.state={failed:!1}}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(i){console.error("Unable to load the 3D game view:",i),this.props.onUnavailable()}render(){return this.state.failed?null:this.props.children}}const Fr=({mapConfig:r,mapKey:i,onInteract:o,onReturn:n,onResetGame:a,onEnterProject:l,interactiveContent:s=_e,isDialogOpen:c,onCloseDialog:L,mediaLoadingStatus:u})=>{var f,O;const S=st(),A=p.useRef(null),[m,x]=p.useState("3d"),[C,W]=p.useState(""),[z,G]=p.useState(""),d={mapDefinition:r==null?void 0:r.mapDefinition,mapKey:i,startPosition:(r==null?void 0:r.startPosition)||{x:0,y:0},title:(r==null?void 0:r.title)||"Loading...",description:(r==null?void 0:r.description)||"Loading map..."},{map:h,playerPos:y,selectedLocation:g,setSelectedLocation:F,canInteract:b,setCanInteract:I,statusMessage:M,setStatusMessage:w,handleCellClick:_}=hr(d,s),E=k=>{var P;if(console.log("Handling interaction with type:",k),k===t.DOOR&&n){console.log("Door interaction detected, calling onReturn"),n();return}if(k===t.PROJECTS&&o){console.log("Projects castle entrance detected, calling onInteract with type:",k),l();return}if([t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.SKIP,t.ART].includes(k)||k===t.RESUME||k===t.SKILLS){o&&(console.log("Location interaction detected, calling onInteract with type:",k),o(k),w("Press Escape to close"));return}if(s[k]){const U=s[k];(P=U.action)!=null&&P.startsWith("http")?window.open(U.action,"_blank"):U.action&&S(U.action),F(null),I(!1),w("Use arrow keys to move, Enter to interact")}},{navigateTo:v,cancel:B,message:Y}=xr({map:h,mapDefinition:d.mapDefinition,mapKey:i,playerPos:y,handleCellClick:_,enabled:m==="3d"&&!c}),{move:ie,interact:le}=dr({playerPos:y,map:h,handleCellClick:_,canInteract:b,selectedLocation:g,handleInteraction:E,onCloseDialog:L,isDialogOpen:c,onManualAction:B}),ce=()=>{W("The 3D view could not be displayed. The classic view is available instead."),x("classic")},ue=(k,P)=>{c||(k===y.x&&P===y.y?(B(),le()):v(k,P))},Z=g===t.PROJECTS?"Projects Castle":g===t.DOOR?"Return to Main Hall":((f=V(g))==null?void 0:f.title)||((O=s[g])==null?void 0:O.title);return p.useEffect(()=>{A.current&&A.current.focus()},[]),p.useEffect(()=>{u!=null&&u.isLoading&&d.title==="Projects Castle"&&w(`Loading project media: ${u.progress}%`)},[u,d.title]),R.jsxs(Kt,{children:[m==="classic"&&R.jsx(Ar,{selectedLocation:g,canInteract:b,statusMessage:M,mapConfig:d,EMOJI_DEFINITIONS:xe,onCellClick:(k,P)=>{const U=_(k,P);if(U)if(U===t.DOOR)w("Press Enter to return to Main Hall");else{const X=V(U);X?w(`Press Enter to view ${X.title}`):s[U]?w(`Press Enter to visit ${s[U].title||"this location"}`):w("Press Enter to interact")}else P>=0&&P<h.length&&k>=0&&k<h[P].length&&Se($(h[P][k]),t.WALL)||w("Use arrow keys to move, Enter to interact")},mediaLoadingStatus:u}),m==="classic"?R.jsx(Or,{map:h,playerPos:y,canInteract:b,onCellClick:(k,P)=>{const U=_(k,P);if(U)if(U===t.DOOR)w("Press Enter to return to Main Hall");else{const X=V(U);X?w(`Press Enter to view ${X.title}`):s[U]?w(`Press Enter to visit ${s[U].title||"this location"}`):w("Press Enter to interact")}else P>=0&&P<h.length&&k>=0&&k<h[P].length&&Se($(h[P][k]),t.WALL)||w("Use arrow keys to move, Enter to interact")},mediaLoadingStatus:u}):R.jsx(Gr,{onUnavailable:ce,children:R.jsx(p.Suspense,{fallback:R.jsx("div",{role:"status",children:"Loading 3D game view..."}),children:R.jsx(Er,{mapDefinition:d.mapDefinition,playerPos:y,onCellClick:ue,onUnavailable:ce,onAssetError:G})})}),R.jsx(fr,{view:m,onChangeView:()=>{W(""),x(m==="3d"?"classic":"3d")},move:ie,interact:le,canInteract:b&&!c,location:Y||(b&&Z?`${Z}: press Enter or Interact.`:""),error:C,assetError:z})]})},br=T.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 2rem;
`,Tr=T.div`
    background: ${r=>r.theme.background};
    padding: 2rem;
    border-radius: 8px;
    max-width: 1200px;
    width: 95%;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    
    &::-webkit-scrollbar {
        width: 8px;
    }
    
    &::-webkit-scrollbar-track {
        background: ${r=>r.theme.background}88;
        border-radius: 4px;
    }
    
    &::-webkit-scrollbar-thumb {
        background: ${r=>r.theme.primary}88;
        border-radius: 4px;
        
        &:hover {
            background: ${r=>r.theme.primary};
        }
    }
`,Wr=T.button`
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: ${r=>r.theme.text};
    
    &:hover {
        opacity: 0.8;
    }
`,Mr=T.h2`
    font-size: 2rem;
    margin-bottom: 1rem;
    color: ${r=>r.theme.text};
`,vr=T.div`
    font-style: italic;
    color: ${r=>r.theme.text}aa;
    margin-bottom: 1rem;
`,Ir=T.div`
    color: ${r=>r.theme.text}88;
    margin-bottom: 1.5rem;
`;T.p`
    line-height: 1.6;
    margin-bottom: 1.5rem;
    color: ${r=>r.theme.text};
`;const ye=T.div`
    margin: 1.5rem 0;
    width: 100%;
    
    /* For media sections, extend to the edges */
    &.media-section {
        margin-left: -2rem;
        margin-right: -2rem;
        width: calc(100% + 4rem);
    }
`,ke=T.h3`
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: ${r=>r.theme.text};
`,je=T.ul`
    list-style-type: disc;
    margin-left: 1.5rem;
    color: ${r=>r.theme.text};
`,wr=T.div`
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
    flex-wrap: wrap;
`,Nr=T.a`
    padding: 0.5rem 1rem;
    background: ${r=>r.theme.primary};
    color: white;
    text-decoration: none;
    border-radius: 4px;
    
    &:hover {
        opacity: 0.9;
    }
`,Cr=T.div`
    margin: 2rem 0;
    text-align: center;
    
    .progress-bar {
        width: 100%;
        height: 8px;
        background: ${r=>r.theme.background}88;
        border-radius: 4px;
        overflow: hidden;
        margin-top: 0.5rem;
    }
    
    .progress-fill {
        height: 100%;
        background: ${r=>r.theme.primary};
        width: ${r=>r.progress||0}%;
        transition: width 0.3s ease;
    }
`,kr=({project:r,onClose:i,mediaLoadingStatus:o})=>{if(!r)return null;const n=o==null?void 0:o.isLoading,a=(o==null?void 0:o.progress)||0;return R.jsx(br,{onClick:i,children:R.jsxs(Tr,{onClick:l=>l.stopPropagation(),children:[R.jsx(Wr,{onClick:i,children:"×"}),R.jsx(Mr,{children:r.title}),r.role&&R.jsx(vr,{children:r.role}),r.date&&R.jsx(Ir,{children:r.date}),n&&R.jsxs(Cr,{progress:a,children:[R.jsxs("p",{children:["Loading media assets: ",a,"%"]}),R.jsx("div",{className:"progress-bar",children:R.jsx("div",{className:"progress-fill"})})]}),r.media&&r.media.length>0&&R.jsx(ye,{className:"media-section",children:R.jsx(Lt,{media:r.media,isLoading:n,loadingProgress:a,project:r})}),r.features&&R.jsxs(ye,{children:[R.jsx(ke,{children:"Key Features"}),R.jsx(je,{children:r.features.map((l,s)=>R.jsx("li",{children:l},s))})]}),r.achievements&&R.jsxs(ye,{children:[R.jsx(ke,{children:"Achievements"}),R.jsx(je,{children:r.achievements.map((l,s)=>R.jsx("li",{children:l},s))})]}),r.links&&R.jsx(wr,{children:Object.entries(r.links).map(([l,s])=>R.jsxs(Nr,{href:s,target:"_blank",rel:"noopener noreferrer",children:["View on ",l.charAt(0).toUpperCase()+l.slice(1)]},l))})]})})},jr=T(Ct)`
  .MuiPaper-root {
    background: ${r=>r.theme.background};
    color: ${r=>r.theme.text};
  }
`,Pr=({section:r,onClose:i})=>{const o=r===t.RESUME,n=o?"experience-title":"skills-title";return R.jsxs(jr,{open:!0,onClose:i,"aria-labelledby":n,maxWidth:"md",fullWidth:!0,children:[R.jsx(Bt,{id:n,children:o?"Resume":"Skills"}),R.jsx(lt,{"aria-label":"Close",onClick:i,sx:{position:"absolute",right:8,top:8,color:"inherit"},children:R.jsx(ct,{})}),R.jsx(Ut,{dividers:!0,children:o?R.jsx(Rt,{}):R.jsx(St,{})})]})},Dr=r=>({puzzle_maker:"puzzleMaker",time_travelers:"timeTravelers",boot_hill:"bootHill",merchcast:"merchcast",vorbiter:"vorbiter",skip:"skip",art:"art"})[r]||r,j={width:20,height:20},se={BSD_DUNGEON:"bsd_dungeon",PERLIN_LANDSCAPE:"perlin_landscape"},he={[t.PUZZLE_MAKER]:.02,[t.VORBITER]:.02,[t.TIME_TRAVELERS]:.02,[t.PROJECTS]:.03,[t.DOOR]:.02,[t.GITHUB]:.01,[t.LINKEDIN]:.01,[t.TWITTER]:.01,[t.TREE]:.15,[t.MOUNTAIN]:.05,[t.WALL]:0,[t.ART]:.01,[t.SKIP]:.01},ze={},Ke=(r=se.BSD_DUNGEON,i={},o=he,n=ze)=>{let a;switch(r){case se.BSD_DUNGEON:a=_r(i,o);break;case se.PERLIN_LANDSCAPE:a=Vr(i,o);break;default:throw new Error(`Unknown map generation algorithm: ${r}`)}const l=$r(a);return Hr(a,n,l),{title:`Generated ${r.replace("_"," ")} Map`,description:`A randomly generated map using the ${r.replace("_"," ")} algorithm.`,mapDefinition:a,startPosition:l}},$r=r=>{let i={x:Math.floor(j.width/2),y:Math.floor(j.height/2)};for(let o=0;o<r.length;o++)for(let n=0;n<r[o].length;n++){const a=r[o][n];if(!a.some(l=>l===t.WALL||l===t.MOUNTAIN||l===t.TREE)&&!a.includes(e.WATER))return{x:n,y:o}}return i},Ur=(r,i)=>{if(r.length>1)return!1;const o=r[0];return i===t.TREE||i===t.MOUNTAIN?o===e.GRASS:i===t.WALL?o===e.FLOOR||o===e.GRASS:o===e.WATER?!1:o===e.FLOOR||o===e.GRASS},Ye=(r,i)=>{for(let o=0;o<r.length;o++)for(let n=0;n<r[o].length;n++){if(n===0||o===0||n===r[o].length-1||o===r.length-1)continue;const a=r[o][n];for(const[l,s]of Object.entries(i))if(!(s<=0)&&Math.random()<s&&Ur(a,l)){const c=a[0];r[o][n]=[[c,l]];break}}},Hr=(r,i,o)=>{if(!(!i||Object.keys(i).length===0))for(let n=0;n<r.length;n++)for(let a=0;a<r[n].length;a++){if(a===0||n===0||a===r[n].length-1||n===r.length-1||a===o.x&&n===o.y)continue;const l=r[n][a];if(!l.some(s=>s===t.WALL||s===t.MOUNTAIN||s===t.TREE)&&!l.includes(e.WATER)){for(const[s,c]of Object.entries(i))if(!(c<=0||s===H.PLAYER)&&Math.random()<c){const L=l[0],u=l.slice(1);r[n][a]=[[L,...u,s]];break}}}},_r=(r={},i=he)=>{const{roomAttempts:o=50,minRoomSize:n=3,maxRoomSize:a=8,corridorDensity:l=.7,useObjectDistribution:s=!0}=r,c=Array(j.height).fill().map(()=>Array(j.width).fill().map(()=>[[e.FLOOR,t.WALL]]));Br(c);const L=zr(c,o,n,a);return Kr(c,L,l),s?Ye(c,i):Yr(c),c},Br=r=>{for(let i=0;i<j.width;i++)r[0][i]=[[e.FLOOR,t.WALL]],r[j.height-1][i]=[[e.FLOOR,t.WALL]];for(let i=0;i<j.height;i++)r[i][0]=[[e.FLOOR,t.WALL]],r[i][j.width-1]=[[e.FLOOR,t.WALL]]},zr=(r,i,o,n)=>{const a=[];for(let l=0;l<i;l++){const s=Math.floor(Math.random()*(n-o+1))+o,c=Math.floor(Math.random()*(n-o+1))+o,L=Math.floor(Math.random()*(j.width-s-2))+1,u=Math.floor(Math.random()*(j.height-c-2))+1;let f=!1;for(const O of a)if(L<=O.x+O.width+1&&L+s+1>=O.x&&u<=O.y+O.height+1&&u+c+1>=O.y){f=!0;break}if(!f){for(let O=u;O<u+c;O++)for(let S=L;S<L+s;S++)r[O][S]=[[e.FLOOR]];a.push({x:L,y:u,width:s,height:c})}}return a},Kr=(r,i,o)=>{if(i.length<2)return;for(let a=0;a<i.length-1;a++){if(Math.random()>o)continue;const l=i[a],s=i[a+1],c=Math.floor(l.x+l.width/2),L=Math.floor(l.y+l.height/2),u=Math.floor(s.x+s.width/2),f=Math.floor(s.y+s.height/2),O=Math.min(c,u),S=Math.max(c,u);for(let x=O;x<=S;x++)r[L][x][0].includes(t.WALL)&&(r[L][x]=[[e.FLOOR]]);const A=Math.min(L,f),m=Math.max(L,f);for(let x=A;x<=m;x++)r[x][u][0].includes(t.WALL)&&(r[x][u]=[[e.FLOOR]])}const n=Math.floor(i.length*o);for(let a=0;a<n;a++){const l=i[Math.floor(Math.random()*i.length)],s=i[Math.floor(Math.random()*i.length)];if(l===s)continue;const c=Math.floor(l.x+l.width/2),L=Math.floor(l.y+l.height/2),u=Math.floor(s.x+s.width/2),f=Math.floor(s.y+s.height/2),O=Math.sign(u-c),S=Math.sign(f-L);let A=c,m=L;if(Math.random()>.5){for(;A!==u;)r[m][A][0].includes(t.WALL)&&(r[m][A]=[[e.FLOOR]]),A+=O;for(;m!==f;)r[m][A][0].includes(t.WALL)&&(r[m][A]=[[e.FLOOR]]),m+=S}else{for(;m!==f;)r[m][A][0].includes(t.WALL)&&(r[m][A]=[[e.FLOOR]]),m+=S;for(;A!==u;)r[m][A][0].includes(t.WALL)&&(r[m][A]=[[e.FLOOR]]),A+=O}}},Yr=r=>{const i=[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.PROJECTS,t.DOOR],o=Math.floor(Math.random()*3)+3;for(let n=0;n<o;n++){let a,l,s=0;do a=Math.floor(Math.random()*(j.width-2))+1,l=Math.floor(Math.random()*(j.height-2))+1,s++;while((r[l][a][0].includes(t.WALL)||r[l][a].length>1)&&s<100);if(s<100){const c=i[Math.floor(Math.random()*i.length)];r[l][a]=[[e.FLOOR,c]]}}},Vr=(r={},i=he)=>{const{waterLevel:o=.3,mountainLevel:n=.7,treeDensity:a=.15,objectDensity:l=.05,scale:s=.1,useObjectDistribution:c=!0}=r,L=Array(j.height).fill().map(()=>Array(j.width).fill().map(()=>[[e.GRASS]])),u=Jr(j.width,j.height,s);for(let f=0;f<j.height;f++)for(let O=0;O<j.width;O++){const S=u[f][O];if(O===0||f===0||O===j.width-1||f===j.height-1){L[f][O]=[[e.GRASS,t.MOUNTAIN]];continue}if(S<o)L[f][O]=[[e.WATER]];else if(S>n)L[f][O]=[[e.GRASS,t.MOUNTAIN]];else if(!c&&S>o+.1&&S<n-.1&&Math.random()<a)L[f][O]=[[e.GRASS,t.TREE]];else if(!c&&S>o+.2&&S<n-.2&&Math.random()<l){const A=[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.PROJECTS,t.GITHUB,t.LINKEDIN],m=A[Math.floor(Math.random()*A.length)];L[f][O]=[[e.GRASS,m]]}}return c&&Ye(L,i),L},Jr=(r,i,o)=>{const n=Array(i).fill().map(()=>Array(r).fill(0));for(let a=0;a<i;a++)for(let l=0;l<r;l++){let s=0,c=1,L=o,u=0;for(let f=0;f<4;f++)s+=c*Zr(l*L,a*L),u+=c,c*=.5,L*=2;n[a][l]=s/u}return n},Zr=(r,i)=>(Math.sin(r*.7+i*1.3)+Math.sin(r*1.1-i*.9)*.8+Math.sin(r*.3+i*2.5)*.4+Math.sin(r*2.9-i*.5)*.2)/3,Ve=r=>{const i={},o=new Set;for(let n=0;n<r.length;n++)for(let a=0;a<r[n].length;a++){const l=r[n][a];if(l.length<=1)continue;const s=l.slice(1);for(const c of s)o.add(c),i[c]||(i[c]=[]),i[c].push({x:a,y:n})}return{objectPositions:i,objectTypes:Array.from(o)}},Je=r=>{const i={};for(const o of r)i[o]=1;return i},Xr=()=>{const r=N.mainHall,{objectTypes:i}=Ve(r.mapDefinition),o=Je(i),n={waterLevel:.3,mountainLevel:.7,treeDensity:.15,scale:.1,useObjectDistribution:!0},a=Ke(se.PERLIN_LANDSCAPE,n,o);return a.title=r.title||"Main Hall",a.description=r.description||"The central area of the portfolio.",Ze(a.mapDefinition,r.startPosition)&&(a.startPosition=r.startPosition),a},qr=()=>{const r=N.projectsCastle,{objectTypes:i}=Ve(r.mapDefinition),o=Je(i),n={roomAttempts:20,minRoomSize:2,maxRoomSize:5,corridorDensity:.9,useObjectDistribution:!0},a=Ke(se.BSD_DUNGEON,n,o);return a.title=r.title||"Projects Castle",a.description=r.description||"Explore the various chambers to discover different projects.",Ze(a.mapDefinition,r.startPosition)&&(a.startPosition=r.startPosition),a},Ze=(r,i)=>{const{x:o,y:n}=i;if(n<0||n>=r.length||o<0||o>=r[0].length)return!1;const a=r[n][o];return!(a.some(l=>l===t.WALL||l===t.MOUNTAIN||l===t.TREE)||a.includes(e.WATER))},Qr=()=>{const r=Xr();N.mainHall=r;const i=qr();return N.projectsCastle=i,console.log("Maps regenerated successfully"),{mainHall:r,projectsCastle:i}},ei={regenerateMaps:!1,regenerateOnNewSession:!1,regenerationInterval:null,preservePlayerPosition:!0,lastRegeneration:null},pe=()=>{const r=te("gameInitSettings",null),i={...ei,...r};return console.log("Retrieved initialization settings:",i),i},ti=r=>{const i={...pe(),...r};return console.log("Saving initialization settings:",i),Re("gameInitSettings",i),i},ri=(r=null)=>{const i=r||pe();if(console.log("Checking if maps should be regenerated:",i),i.regenerateMaps)return console.log("Maps will be regenerated because regenerateMaps is true"),!0;if(i.regenerateOnNewSession){const o=te("lastGameSession",null),n=new Date().toISOString();if(console.log("Checking new session regeneration:",{regenerateOnNewSession:i.regenerateOnNewSession,lastSession:o,currentSession:n}),!o||new Date(n)-new Date(o)>36e5)return Re("lastGameSession",n),console.log("Maps will be regenerated because this is a new session"),!0}if(i.regenerationInterval&&i.lastRegeneration){const o=new Date,n=new Date(i.lastRegeneration),a=i.regenerationInterval,l=a*60*60*1e3;if(console.log("Checking interval regeneration:",{regenerationInterval:i.regenerationInterval,lastRegeneration:i.lastRegeneration,timeSinceLastRegen:(o-n)/(3600*1e3)+" hours",intervalHours:a}),o-n>l)return console.log("Maps will be regenerated because the interval has passed"),!0}return console.log("Maps will not be regenerated based on current settings"),!1},ii=async({settings:r=null,onComplete:i=()=>{},setCurrentMap:o=null,setMapConfig:n=null})=>{console.log("Initializing maps with options:",{hasSettings:!!r,hasSetCurrentMap:!!o,hasSetMapConfig:!!n});const a=r||pe(),l=ri(a);if(console.log("Should regenerate maps:",l),l){console.log("Regenerating maps during initialization...");try{const s=Qr();console.log("Maps regenerated successfully:",Object.keys(s));const c=ti({lastRegeneration:new Date().toISOString(),regenerateMaps:!1});if(console.log("Updated settings after regeneration:",c),o&&n){const L=te("gameState",{currentMap:"mainHall"}).currentMap||"mainHall";console.log("Updating current map configuration:",L),n(s[L])}return i(s),s}catch(s){return console.error("Error regenerating maps during initialization:",s),i(null,s),null}}else return console.log("Skipping map regeneration during initialization"),i(null),null},Ge={mapGeneratorDefaults:{objectProbabilities:he,characterProbabilities:ze},gameInitDefaults:pe(),mapConfigs:{mainHall:{dimensions:N.mainHall.mapDefinition?{width:N.mainHall.mapDefinition[0].length,height:N.mainHall.mapDefinition.length}:null,startPosition:N.mainHall.startPosition,title:N.mainHall.title,description:N.mainHall.description},projectsCastle:{dimensions:N.projectsCastle.mapDefinition?{width:N.projectsCastle.mapDefinition[0].length,height:N.projectsCastle.mapDefinition.length}:null,startPosition:N.projectsCastle.startPosition,title:N.projectsCastle.title,description:N.projectsCastle.description}}},Pe=async()=>{console.log("Exporting default settings to JSON files...");const r={success:!0,exported:[],errors:[]};try{for(const[i,o]of Object.entries(Ge))try{const n=JSON.stringify(o,null,2),a=new Blob([n],{type:"application/json"}),l=URL.createObjectURL(a),s=document.createElement("a");s.href=l,s.download=`${i}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(l),console.log(`Exported ${i}.json successfully`),r.exported.push(i)}catch(n){console.error(`Error exporting ${i}.json:`,n),r.errors.push({name:i,error:n.message}),r.success=!1}console.log("Default settings:",Ge)}catch(i){console.error("Error exporting settings:",i),r.success=!1,r.errors.push({name:"general",error:i.message})}return r},De=()=>{console.log("=== DEFAULT SETTINGS ===");for(const[r,i]of Object.entries(Ge))console.log(`
--- ${r} ---`),console.log(JSON.stringify(i,null,2));console.log(`
=== END DEFAULT SETTINGS ===`)},oi=()=>{const r=[];return N||r.push("MAPS configuration not loaded"),t||r.push("OBJECTS not loaded"),ee||r.push("projectsData not loaded"),ee&&(typeof ee!="object"||Object.keys(ee).length===0)&&r.push("projectsData is empty or invalid format"),r.length>0?(console.error("Initialization errors:",r),{valid:!1,errors:r}):{valid:!0,errors:[]}},Xe=p.forwardRef(({currentLayout:r,currentTheme:i,onThemeChange:o},n)=>{const[a,l]=p.useState("mainHall"),[s,c]=p.useState(!1),[L,u]=p.useState(null),[f,O]=p.useState(null),[S,A]=p.useState(null),[m,x]=p.useState(!1),[C,W]=p.useState(N.mainHall),[z,G]=p.useState({isLoading:!1,progress:0,loaded:0,total:0}),[d,h]=p.useState({isRegenerating:!1,message:""}),[y,g]=p.useState(!1),F=p.useMemo(()=>({...C,layout:r,theme:i,onThemeChange:o}),[C,r,i,o]);p.useMemo(()=>N[a]||N.mainHall,[a]),p.useEffect(()=>{(async()=>{try{te("exportSettingsOnLaunch",!0)&&!y&&(console.log("Exporting default settings on launch..."),De(),te("exportSettingsToJson",!1)&&await Pe(),g(!0),Re("exportSettingsOnLaunch",!1))}catch(E){console.error("Error exporting default settings:",E)}})()},[y]),p.useEffect(()=>{(()=>{try{const E=te("gameState",null);E&&E.currentMap&&(l(E.currentMap),N[E.currentMap]&&W(N[E.currentMap]))}catch(E){console.warn("Error loading saved game state:",E)}})()},[]),p.useEffect(()=>(!s&&!L&&(async()=>{try{const E=oi();if(!E.valid){u(E.errors.join(", "));return}G({isLoading:!0,progress:0,loaded:0,total:0});const v=ot(B=>{G(B)},200);h({isRegenerating:!0,message:"Checking map regeneration settings..."}),await ii({setCurrentMap:l,setMapConfig:W,onComplete:(B,Y)=>{Y?(console.error("Map regeneration error:",Y),h({isRegenerating:!1,message:`Map regeneration error: ${Y.message}`})):B?(console.log("Maps regenerated successfully:",Object.keys(B)),h({isRegenerating:!1,message:"Maps regenerated successfully"})):h({isRegenerating:!1,message:""})}}),await nt(v),c(!0)}catch(E){console.error("Game initialization error:",E),u(E.message||"Failed to initialize game")}})(),()=>{}),[s,L]),p.useEffect(()=>{const E=at(()=>{try{Re("gameState",{currentMap:a,lastSaved:new Date().toISOString()})}catch(v){console.warn("Error saving game state:",v)}},500);return E(),()=>{E.cancel()}},[a]),p.useImperativeHandle(n,()=>({handleResetGame:()=>{_()},exportSettings:async()=>{try{return De(),await Pe()}catch(E){return console.error("Error exporting settings:",E),{success:!1,error:E.message}}}}));const b=p.useMemo(()=>E=>{console.log("Project interaction with cell type:",E);const v=Dr(E);v&&ee[v]?(O(v),x(!0)):(x(!1),O(null))},[]),I=p.useMemo(()=>()=>{x(!1),A(null)},[]),M=p.useMemo(()=>()=>{l("mainHall"),W(N.mainHall)},[]),w=p.useMemo(()=>()=>{l("projectsCastle"),W(N.projectsCastle)},[]),_=p.useMemo(()=>()=>{console.log("Resetting game..."),l("mainHall"),W(N.mainHall),O(null),A(null),x(!1);try{localStorage.removeItem("gameState")}catch(E){console.warn("Error clearing game state:",E)}},[]);return L?R.jsxs("div",{style:{padding:"20px",textAlign:"center"},children:[R.jsx("h2",{children:"Failed to initialize game"}),R.jsx("p",{children:L}),R.jsx("button",{onClick:()=>window.location.reload(),children:"Retry"})]}):s?R.jsxs(R.Fragment,{children:[R.jsx(Fr,{mapConfig:F,mapKey:a,onInteract:E=>{E===t.RESUME||E===t.SKILLS?(A(E),x(!0)):b(E)},onReturn:M,onEnterProject:w,isDialogOpen:m,onCloseDialog:I}),m&&S&&R.jsx(Pr,{section:S,onClose:I}),m&&!S&&f&&R.jsx(kr,{project:ee[f],onClose:I})]}):R.jsxs("div",{style:{padding:"20px",textAlign:"center"},children:[R.jsx("h2",{children:"Loading Game..."}),d.isRegenerating&&R.jsx("div",{style:{marginBottom:"20px"},children:R.jsx("p",{children:d.message})}),R.jsxs("p",{children:["Loading media: ",Math.round(z.progress),"%"]}),R.jsx("div",{style:{width:"100%",height:"20px",backgroundColor:"#eee",borderRadius:"10px",overflow:"hidden"},children:R.jsx("div",{style:{width:`${z.progress*100}%`,height:"100%",backgroundColor:"#4CAF50",transition:"width 0.3s ease"}})})]})});Xe.displayName="GameApp";const ai=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"}));export{ai as G,t as O,e as T};
