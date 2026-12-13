const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GameMap3D-0zW7pnVc.js","assets/index-vQF0eniy.js"])))=>i.map(i=>d[i]);
import{e as ot,g as de,a as Le,s as q,c as Z,m as Ge,b as it,r as h,u as Ae,j as S,d as te,f as he,B as st,M as at,P as De,h as lt,F as Fe,i as ct,k as oe,l as v,n as St,R as Rt,_ as Ot,o as dt,I as Lt,C as At,E as ht,S as ut,p as re,q as Re,t as pt,v as ee,w as gt,x as ft}from"./index-vQF0eniy.js";function mt(){return ot}function Et(r){return de("MuiTypography",r)}Le("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]);const xt={primary:!0,secondary:!0,error:!0,info:!0,success:!0,warning:!0,textPrimary:!0,textSecondary:!0,textDisabled:!0},bt=mt(),Tt=r=>{const{align:n,gutterBottom:o,noWrap:i,paragraph:s,variant:l,classes:a}=r,c={root:["root",l,r.align!=="inherit"&&`align${Z(n)}`,o&&"gutterBottom",i&&"noWrap",s&&"paragraph"]};return he(c,Et,a)},Gt=q("span",{name:"MuiTypography",slot:"Root",overridesResolver:(r,n)=>{const{ownerState:o}=r;return[n.root,o.variant&&n[o.variant],o.align!=="inherit"&&n[`align${Z(o.align)}`],o.noWrap&&n.noWrap,o.gutterBottom&&n.gutterBottom,o.paragraph&&n.paragraph]}})(Ge(({theme:r})=>{var n;return{margin:0,variants:[{props:{variant:"inherit"},style:{font:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}},...Object.entries(r.typography).filter(([o,i])=>o!=="inherit"&&i&&typeof i=="object").map(([o,i])=>({props:{variant:o},style:i})),...Object.entries(r.palette).filter(it()).map(([o])=>({props:{color:o},style:{color:(r.vars||r).palette[o].main}})),...Object.entries(((n=r.palette)==null?void 0:n.text)||{}).filter(([,o])=>typeof o=="string").map(([o])=>({props:{color:`text${Z(o)}`},style:{color:(r.vars||r).palette.text[o]}})),{props:({ownerState:o})=>o.align!=="inherit",style:{textAlign:"var(--Typography-textAlign)"}},{props:({ownerState:o})=>o.noWrap,style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},{props:({ownerState:o})=>o.gutterBottom,style:{marginBottom:"0.35em"}},{props:({ownerState:o})=>o.paragraph,style:{marginBottom:16}}]}})),ye={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},Ft=h.forwardRef(function(n,o){const{color:i,...s}=Ae({props:n,name:"MuiTypography"}),l=!xt[i],a=bt({...s,...l&&{color:i}}),{align:c="inherit",className:O,component:A,gutterBottom:m=!1,noWrap:L=!1,paragraph:R=!1,variant:d="body1",variantMapping:g=ye,...E}=a,P={...a,align:c,color:i,className:O,component:A,gutterBottom:m,noWrap:L,paragraph:R,variant:d,variantMapping:g},I=A||(R?"p":g[d]||ye[d])||"span",j=Tt(P);return S.jsx(Gt,{as:I,ref:o,className:te(j.root,O),...E,ownerState:P,style:{...c!=="inherit"&&{"--Typography-textAlign":c},...E.style}})});function yt(r){return de("MuiDialog",r)}const ge=Le("MuiDialog",["root","scrollPaper","scrollBody","container","paper","paperScrollPaper","paperScrollBody","paperWidthFalse","paperWidthXs","paperWidthSm","paperWidthMd","paperWidthLg","paperWidthXl","paperFullWidth","paperFullScreen"]),$e=h.createContext({}),Mt=q(st,{name:"MuiDialog",slot:"Backdrop",overrides:(r,n)=>n.backdrop})({zIndex:-1}),Wt=r=>{const{classes:n,scroll:o,maxWidth:i,fullWidth:s,fullScreen:l}=r,a={root:["root"],container:["container",`scroll${Z(o)}`],paper:["paper",`paperScroll${Z(o)}`,`paperWidth${Z(String(i))}`,s&&"paperFullWidth",l&&"paperFullScreen"]};return he(a,yt,n)},It=q(at,{name:"MuiDialog",slot:"Root",overridesResolver:(r,n)=>n.root})({"@media print":{position:"absolute !important"}}),vt=q("div",{name:"MuiDialog",slot:"Container",overridesResolver:(r,n)=>{const{ownerState:o}=r;return[n.container,n[`scroll${Z(o.scroll)}`]]}})({height:"100%","@media print":{height:"auto"},outline:0,variants:[{props:{scroll:"paper"},style:{display:"flex",justifyContent:"center",alignItems:"center"}},{props:{scroll:"body"},style:{overflowY:"auto",overflowX:"hidden",textAlign:"center","&::after":{content:'""',display:"inline-block",verticalAlign:"middle",height:"100%",width:"0"}}}]}),Nt=q(De,{name:"MuiDialog",slot:"Paper",overridesResolver:(r,n)=>{const{ownerState:o}=r;return[n.paper,n[`scrollPaper${Z(o.scroll)}`],n[`paperWidth${Z(String(o.maxWidth))}`],o.fullWidth&&n.paperFullWidth,o.fullScreen&&n.paperFullScreen]}})(Ge(({theme:r})=>({margin:32,position:"relative",overflowY:"auto","@media print":{overflowY:"visible",boxShadow:"none"},variants:[{props:{scroll:"paper"},style:{display:"flex",flexDirection:"column",maxHeight:"calc(100% - 64px)"}},{props:{scroll:"body"},style:{display:"inline-block",verticalAlign:"middle",textAlign:"initial"}},{props:({ownerState:n})=>!n.maxWidth,style:{maxWidth:"calc(100% - 64px)"}},{props:{maxWidth:"xs"},style:{maxWidth:r.breakpoints.unit==="px"?Math.max(r.breakpoints.values.xs,444):`max(${r.breakpoints.values.xs}${r.breakpoints.unit}, 444px)`,[`&.${ge.paperScrollBody}`]:{[r.breakpoints.down(Math.max(r.breakpoints.values.xs,444)+32*2)]:{maxWidth:"calc(100% - 64px)"}}}},...Object.keys(r.breakpoints.values).filter(n=>n!=="xs").map(n=>({props:{maxWidth:n},style:{maxWidth:`${r.breakpoints.values[n]}${r.breakpoints.unit}`,[`&.${ge.paperScrollBody}`]:{[r.breakpoints.down(r.breakpoints.values[n]+32*2)]:{maxWidth:"calc(100% - 64px)"}}}})),{props:({ownerState:n})=>n.fullWidth,style:{width:"calc(100% - 64px)"}},{props:({ownerState:n})=>n.fullScreen,style:{margin:0,width:"100%",maxWidth:"100%",height:"100%",maxHeight:"none",borderRadius:0,[`&.${ge.paperScrollBody}`]:{margin:0,maxWidth:"100%"}}}]}))),wt=h.forwardRef(function(n,o){const i=Ae({props:n,name:"MuiDialog"}),s=lt(),l={enter:s.transitions.duration.enteringScreen,exit:s.transitions.duration.leavingScreen},{"aria-describedby":a,"aria-labelledby":c,"aria-modal":O=!0,BackdropComponent:A,BackdropProps:m,children:L,className:R,disableEscapeKeyDown:d=!1,fullScreen:g=!1,fullWidth:E=!1,maxWidth:P="sm",onBackdropClick:I,onClick:j,onClose:x,open:p,PaperComponent:u=De,PaperProps:f={},scroll:b="paper",slots:F={},slotProps:M={},TransitionComponent:T=Fe,transitionDuration:y=l,TransitionProps:_,...Y}=i,W={...i,disableEscapeKeyDown:d,fullScreen:g,fullWidth:E,maxWidth:P,scroll:b},G=Wt(W),B=h.useRef(),K=Q=>{B.current=Q.target===Q.currentTarget},X=Q=>{j&&j(Q),B.current&&(B.current=null,I&&I(Q),x&&x(Q,"backdropClick"))},ne=ct(c),le=h.useMemo(()=>({titleId:ne}),[ne]),ce={transition:T,...F},Se={transition:_,paper:f,backdrop:m,...M},N={slots:ce,slotProps:Se},[$,H]=oe("root",{elementType:It,shouldForwardComponentProp:!0,externalForwardedProps:N,ownerState:W,className:te(G.root,R),ref:o}),[z,Xe]=oe("backdrop",{elementType:Mt,shouldForwardComponentProp:!0,externalForwardedProps:N,ownerState:W}),[qe,Qe]=oe("paper",{elementType:Nt,shouldForwardComponentProp:!0,externalForwardedProps:N,ownerState:W,className:te(G.paper,f.className)}),[et,tt]=oe("container",{elementType:vt,externalForwardedProps:N,ownerState:W,className:te(G.container)}),[rt,nt]=oe("transition",{elementType:Fe,externalForwardedProps:N,ownerState:W,additionalProps:{appear:!0,in:p,timeout:y,role:"presentation"}});return S.jsx($,{closeAfterTransition:!0,slots:{backdrop:z},slotProps:{backdrop:{transitionDuration:y,as:A,...Xe}},disableEscapeKeyDown:d,onClose:x,open:p,onClick:X,...H,...Y,children:S.jsx(rt,{...nt,children:S.jsx(et,{onMouseDown:K,...tt,children:S.jsx(qe,{as:u,elevation:24,role:"dialog","aria-describedby":a,"aria-labelledby":ne,"aria-modal":O,...Qe,children:S.jsx($e.Provider,{value:le,children:L})})})})})});function Pt(r){return de("MuiDialogContent",r)}Le("MuiDialogContent",["root","dividers"]);function jt(r){return de("MuiDialogTitle",r)}const kt=Le("MuiDialogTitle",["root"]),Ct=r=>{const{classes:n,dividers:o}=r;return he({root:["root",o&&"dividers"]},Pt,n)},Ut=q("div",{name:"MuiDialogContent",slot:"Root",overridesResolver:(r,n)=>{const{ownerState:o}=r;return[n.root,o.dividers&&n.dividers]}})(Ge(({theme:r})=>({flex:"1 1 auto",WebkitOverflowScrolling:"touch",overflowY:"auto",padding:"20px 24px",variants:[{props:({ownerState:n})=>n.dividers,style:{padding:"16px 24px",borderTop:`1px solid ${(r.vars||r).palette.divider}`,borderBottom:`1px solid ${(r.vars||r).palette.divider}`}},{props:({ownerState:n})=>!n.dividers,style:{[`.${kt.root} + &`]:{paddingTop:0}}}]}))),Dt=h.forwardRef(function(n,o){const i=Ae({props:n,name:"MuiDialogContent"}),{className:s,dividers:l=!1,...a}=i,c={...i,dividers:l},O=Ct(c);return S.jsx(Ut,{className:te(O.root,s),ownerState:c,ref:o,...a})}),$t=r=>{const{classes:n}=r;return he({root:["root"]},jt,n)},Ht=q(Ft,{name:"MuiDialogTitle",slot:"Root",overridesResolver:(r,n)=>n.root})({padding:"16px 24px",flex:"0 0 auto"}),_t=h.forwardRef(function(n,o){const i=Ae({props:n,name:"MuiDialogTitle"}),{className:s,id:l,...a}=i,c=i,O=$t(c),{titleId:A=l}=h.useContext($e);return S.jsx(Ht,{component:"h2",className:te(O.root,s),ownerState:c,ref:o,variant:"h6",id:l??A,...a})}),e={FLOOR:"floor",GRASS:"grass",WATER:"water"},t={DOOR:"door",PUZZLE_MAKER:"puzzle_maker",VORBITER:"vorbiter",TIME_TRAVELERS:"time_travelers",BOOT_HILL:"boot_hill",MERCHCAST:"merchcast",RESUME:"resume",SKILLS:"skills",SKIP:"skip",PROJECTS:"projects",LINKEDIN:"linkedin",TWITTER:"twitter",GITHUB:"github",WALL:"wall",TREE:"tree",MOUNTAIN:"mountain",ART:"art"},D={PLAYER:"player"},Me=r=>r===t.WALL||r===t.TREE||r===t.MOUNTAIN,w={mainHall:{title:"",description:"",mapDefinition:[[[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.WATER],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.LINKEDIN],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS,t.PROJECTS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.GITHUB],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.WATER],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.TREE],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS],[e.GRASS,t.MOUNTAIN]],[[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN],[e.GRASS,t.MOUNTAIN]]],startPosition:{x:3,y:5}},projectsCastle:{mapDefinition:[[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.MERCHCAST],[e.FLOOR],[e.FLOOR,t.BOOT_HILL],[e.FLOOR,t.WALL],[e.FLOOR,t.PUZZLE_MAKER],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.TIME_TRAVELERS],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.DOOR],[e.FLOOR],[e.FLOOR,t.ART],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.RESUME],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.SKILLS],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.VORBITER],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR],[e.FLOOR],[e.FLOOR],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]],[[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL],[e.FLOOR,t.WALL]]],startPosition:{x:3,y:4},title:"Projects Castle",description:"Explore the various chambers to discover different projects."}};Object.entries(w).forEach(([r,n])=>{if(!n.mapDefinition||!Array.isArray(n.mapDefinition))throw new Error(`Invalid map definition for ${r}`);if(!n.startPosition||typeof n.startPosition.x!="number"||typeof n.startPosition.y!="number")throw new Error(`Invalid start position for ${r}`)});console.log("Map configurations validated successfully");console.log("Available maps:",Object.keys(w));const xe={[t.DOOR]:"🚪",[t.PUZZLE_MAKER]:"🧩",[t.VORBITER]:"🌍",[t.TIME_TRAVELERS]:"⏳",[t.BOOT_HILL]:"👢",[t.MERCHCAST]:"🌐",[t.RESUME]:"📜",[t.SKILLS]:"📚",[t.SKIP]:"🎮",[t.ART]:"🎨",[t.PROJECTS]:"🏰",[t.LINKEDIN]:"💼",[t.GITHUB]:"💻",[t.WALL]:"⬛",[t.TREE]:"🌳",[t.MOUNTAIN]:"⛰️",[D.PLAYER]:"🧙‍♂️"},Bt=24,zt=v.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${r=>r.theme.background};
  overflow: hidden;
`,Kt=v.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow: hidden;
  padding: 20px;
`,Vt=v.div`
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
  margin-top: ${Bt}px;
`,Yt=v.div`
  display: flex;
  width: fit-content;
  justify-content: flex-start;
`,Jt=v.div`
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
`,We=v.div`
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
`;v.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 250px;
  border-radius: 8px;
  background: ${r=>`${r.theme.background}33`};
  backdrop-filter: blur(4px);
`;const Ie=v.div`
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
`,Zt=v.h2`
  margin: 0;
  padding: 1rem;
  color: ${r=>r.theme.primary};
  font-size: 1.5rem;
  background: ${r=>`${r.theme.background}B3`};
  border-radius: 8px 8px 0 0;
`,Xt=v.h3`
  margin: 0;
  padding: 0.75rem 1.5rem;
  color: ${r=>r.theme.primary};
  font-size: 1.2rem;
  background: ${r=>`${r.theme.background}B3`};
`,qt=v.div`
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
`,Qt=v.div`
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
`,He={[t.ABOUT]:{title:"About Me Scroll",description:"Discover the tale of a developer's journey through the realms of game design and programming.",action:"/about"},[t.PORTFOLIO]:{title:"Project Artifacts",description:"A collection of magical creations and digital enchantments.",action:"/portfolio"},[t.CONTACT]:{title:"Message Shrine",description:"Send a message across the digital realm.",action:"/contact"},[t.PROJECTS]:{title:"Project Castle",description:"Explore the fortress of completed quests and ongoing adventures."},[t.RESUME]:{title:"Resume",description:"Explore professional experience and education."},[t.SKILLS]:{title:"Skills",description:"Explore technical and creative skills."},[t.GITHUB]:{title:"GitHub Portal",description:"Enter the repository of source code mysteries.",action:"https://github.com/parkercast"},[t.LINKEDIN]:{title:"LinkedIn Network",description:"Connect with fellow adventurers in the professional realm.",action:"https://www.linkedin.com/in/parker-crane-a1ab7162/"},[t.BLOG]:{title:"Blog Library",description:"Ancient texts and modern thoughts combined.",action:"/blog"},[t.DOOR]:{title:"Return Door",description:"Return to the main hall."},[D.PLAYER]:{title:"You",description:"Your character in this realm."},[t.WALL]:{title:"Wall",description:"A solid barrier."}},U=r=>Array.isArray(r)?r:[r],Oe=(r,n)=>U(r).includes(n),J=r=>{switch(r){case t.PUZZLE_MAKER:return{title:"Puzzle Maker",description:"A tacticsal puzzle game featuring user generated level creation. Click to explore the project."};case t.VORBITER:return{title:"Vorbiter",description:"An orbital mechanics simulation game. Click to learn more about the project."};case t.TIME_TRAVELERS:return{title:"Time Travelers",description:"A time-bending adventure game. Click to discover the project details."};case t.BOOT_HILL:return{title:"Boot Hill",description:"A campaign management application for tabletop role-playing."};case t.MERCHCAST:return{title:"Merchcast",description:"A commerce platform for independent vendors and creators."};case t.RESUME:case t.SKILLS:return He[r];case t.SKIP:return{title:"Skip",description:"A minimalist platformer game focused on precise movement and timing."};case t.ART:return{title:"Art Portfolio",description:"A collection of Art pieces showcasing various styles and techniques. Click to view the artwork."};case t.LINKEDIN:return{title:"LinkedIn",description:"My linked in profile."};case t.GITHUB:return{title:"GitHub",description:"My GitHub profile."};case t.PROJECTS:return{title:"Projects",description:"A collection of projects showcasing various styles and techniques. Click to view the projects."};default:return null}},er=r=>{if(!r||!Array.isArray(r))return console.error("Invalid map definition provided to extractUniqueObjectsFromMap"),new Set;const n=new Set;return r.forEach(o=>{o.forEach(i=>{const s=U(i);if(s.length>1)for(let l=1;l<s.length;l++)n.add(s[l])})}),n},tr=(r,n)=>{if(!r||!Array.isArray(r)||!n)return console.error("Invalid parameters provided to findObjectPositionOnMap"),null;for(let o=0;o<r.length;o++){const i=r[o];for(let s=0;s<i.length;s++){const l=i[s];if(U(l).includes(n))return{x:s,y:o}}}return null},ve=(r,n,o,i)=>Math.abs(o-r)+Math.abs(i-n),Ne=(r,n,o,i,s=null)=>({x:r,y:n,g:o,h:i,f:o+i,parent:s}),rr=(r,n,o,i)=>r>=0&&r<o&&n>=0&&n<i,nr=(r,n,o,i={})=>{var a;const{impassableObjects:s=["wall","tree","mountain"]}=i;if(!rr(n,o,r[0].length,r.length))return!1;const l=(a=r[o])==null?void 0:a[n];return l==null?!1:!(Array.isArray(l)?l:[l]).some(c=>s.includes(c))},or=(r,n)=>[{x:r+1,y:n},{x:r-1,y:n},{x:r,y:n+1},{x:r,y:n-1}],ir=r=>{const n=[];let o=r;for(;o;)n.unshift({x:o.x,y:o.y}),o=o.parent;return n},_e=(r,n,o,i,s,l={})=>{const a=new Set,c=new Set,O=new Map,A=Ne(n,o,0,ve(n,o,i,s));for(a.add(`${n},${o}`),O.set(`${n},${o}`,A);a.size>0;){let m=null,L=1/0;for(const d of a){const g=O.get(d);g.f<L&&(L=g.f,m=d)}const R=O.get(m);if(R.x===i&&R.y===s)return ir(R);a.delete(m),c.add(m);for(const d of or(R.x,R.y)){const g=`${d.x},${d.y}`;if(c.has(g)||!nr(r,d.x,d.y,l))continue;const E=R.g+1,P=ve(d.x,d.y,i,s);let I=O.get(g);I?E<I.g&&(I.g=E,I.f=E+P,I.parent=R):(I=Ne(d.x,d.y,E,P,R),O.set(g,I),a.add(g))}}return null},C={STRENGTH:"strength",DEXTERITY:"dexterity",CONSTITUTION:"constitution",INTELLIGENCE:"intelligence",WISDOM:"wisdom",CHARISMA:"charisma"},be=[0,300,900,2700,6500,14e3,23e3,34e3,48e3,64e3,85e3,1e5,12e4,14e4,165e3,195e3,225e3,265e3,305e3,355e3],se={FIGHTER:{name:"Fighter",primaryAbility:C.STRENGTH,hitDie:10,savingThrows:[C.STRENGTH,C.CONSTITUTION],features:{1:["Fighting Style","Second Wind"],2:["Action Surge (one use)"],3:["Martial Archetype"],4:["Ability Score Improvement"],5:["Extra Attack"],6:["Ability Score Improvement"],7:["Martial Archetype feature"],8:["Ability Score Improvement"],9:["Indomitable (one use)"],10:["Martial Archetype feature"],11:["Extra Attack (2)"],12:["Ability Score Improvement"],13:["Indomitable (two uses)"],14:["Ability Score Improvement"],15:["Martial Archetype feature"],16:["Ability Score Improvement"],17:["Action Surge (two uses)","Indomitable (three uses)"],18:["Martial Archetype feature"],19:["Ability Score Improvement"],20:["Extra Attack (3)"]}},WIZARD:{name:"Wizard",primaryAbility:C.INTELLIGENCE,hitDie:6,savingThrows:[C.INTELLIGENCE,C.WISDOM],features:{1:["Spellcasting","Arcane Recovery"],2:["Arcane Tradition"],3:["Cantrip Formulas"],4:["Ability Score Improvement"],5:[],6:["Arcane Tradition feature"],7:[],8:["Ability Score Improvement"],9:[],10:["Arcane Tradition feature"],11:[],12:["Ability Score Improvement"],13:[],14:["Arcane Tradition feature"],15:[],16:["Ability Score Improvement"],17:[],18:["Spell Mastery"],19:["Ability Score Improvement"],20:["Signature Spells"]}},ROGUE:{name:"Rogue",primaryAbility:C.DEXTERITY,hitDie:8,savingThrows:[C.DEXTERITY,C.INTELLIGENCE],features:{1:["Expertise","Sneak Attack","Thieves' Cant"],2:["Cunning Action"],3:["Roguish Archetype"],4:["Ability Score Improvement"],5:["Uncanny Dodge"],6:["Expertise"],7:["Evasion"],8:["Ability Score Improvement"],9:["Roguish Archetype feature"],10:["Ability Score Improvement"],11:["Reliable Talent"],12:["Ability Score Improvement"],13:["Roguish Archetype feature"],14:["Blindsense"],15:["Slippery Mind"],16:["Ability Score Improvement"],17:["Roguish Archetype feature"],18:["Elusive"],19:["Ability Score Improvement"],20:["Stroke of Luck"]}}},sr=r=>Math.floor((r-10)/2),fe=(r,n,o)=>{const i=sr(o),s=se[r].hitDie;let l=s+i;if(n>1){const a=Math.floor(s/2)+1;l+=(n-1)*(a+i)}return l},we=r=>{for(let n=be.length-1;n>=0;n--)if(r>=be[n])return n+1;return 1},ar=r=>r>=20?null:be[r];class lr{constructor({x:n,y:o,type:i="player",characterClass:s="FIGHTER",name:l="Adventurer",abilityScores:a={[C.STRENGTH]:15,[C.DEXTERITY]:14,[C.CONSTITUTION]:13,[C.INTELLIGENCE]:12,[C.WISDOM]:10,[C.CHARISMA]:8},maxHealth:c=0,currentHealth:O=0,experience:A=0,level:m=1,features:L=[],isPlayerControlled:R=!1}){this.x=n,this.y=o,this.type=i,this.name=l,this.characterClass=s,this.abilityScores={...a},this.features=[...L],L.length===0&&se[s]&&(this.features=[...se[s].features[1]||[]]),c===0?this.maxHealth=fe(s,m,a[C.CONSTITUTION]):this.maxHealth=c,this.currentHealth=O===0?this.maxHealth:O,this.experience=A,this.level=m;const d=we(A);d>this.level&&(this.level=d),this.isPlayerControlled=R,this.isAnimating=!1,this.currentPath=null,this.currentPathIndex=0,this.offset={x:0,y:0}}moveTo(n,o,i,s){if(this.isAnimating)return!1;const l=_e(i,this.x,this.y,n,o);return l?(this.startMovement(l,i,s),!0):!1}startMovement(n,o,i){this.isAnimating=!0,this.currentPath=n,this.currentPathIndex=0,this.offset={x:0,y:0},this.animateStep(n,o,i)}animateStep(n,o,i){if(this.currentPathIndex<n.length-1){const s=n[this.currentPathIndex],l=n[this.currentPathIndex+1],a=l.x-s.x,c=l.y-s.y;this.offset={x:a,y:c},setTimeout(()=>{this.x=l.x,this.y=l.y,this.currentPathIndex++,this.offset={x:0,y:0},i(this.x,this.y),this.animateStep(n,o,i)},100)}else this.isAnimating=!1,this.currentPath=null,this.currentPathIndex=0,this.offset={x:0,y:0}}getAnimationOffset(){return this.offset}isCurrentlyAnimating(){return this.isAnimating}getPosition(){return{x:this.x,y:this.y}}setPosition(n,o){this.x=n,this.y=o}takeDamage(n){return this.currentHealth=Math.max(0,this.currentHealth-n),this.currentHealth<=0}heal(n){this.currentHealth=Math.min(this.maxHealth,this.currentHealth+n)}addExperience(n){var s;const o=this.level;this.experience+=n;const i=we(this.experience);if(i>o){this.level=i;let l=[];for(let c=o+1;c<=i;c++)(s=se[this.characterClass])!=null&&s.features[c]&&(l=[...l,...se[this.characterClass].features[c]]);this.features=[...this.features,...l];const a=this.maxHealth;return this.maxHealth=fe(this.characterClass,i,this.abilityScores[C.CONSTITUTION]),this.currentHealth=this.maxHealth,{previousLevel:o,newLevel:i,newFeatures:l,hitPointsGained:this.maxHealth-a}}return null}increaseAbilityScore(n,o=1){if(this.abilityScores[n]&&(this.abilityScores[n]=Math.min(20,this.abilityScores[n]+o),n===C.CONSTITUTION)){const i=this.maxHealth;this.maxHealth=fe(this.characterClass,this.level,this.abilityScores[C.CONSTITUTION]),this.currentHealth+=this.maxHealth-i}}getCharacterData(){return{name:this.name,class:this.characterClass,level:this.level,xp:this.experience,abilityScores:{...this.abilityScores},hitPoints:this.currentHealth,maxHitPoints:this.maxHealth,features:[...this.features]}}updateFromCharacterData(n){n&&(this.name=n.name||this.name,this.characterClass=n.class||this.characterClass,this.level=n.level||this.level,this.experience=n.xp||this.experience,n.abilityScores&&(this.abilityScores={...n.abilityScores}),this.currentHealth=n.hitPoints||this.currentHealth,this.maxHealth=n.maxHitPoints||this.maxHealth,n.features&&(this.features=[...n.features]))}getNextLevelXP(){return ar(this.level)}}const cr=32,Pe=6,Sr=200,me={width:25,height:25},V={width:4,height:4},Rr=48,Or=({map:r,playerPos:n,canInteract:o,onCellClick:i})=>{const[s,l]=h.useState(me),[a,c]=h.useState(cr),O=h.useRef(null),[A,m]=h.useState(!1);O.current||(O.current=new lr({x:n.x,y:n.y,type:"player",isPlayerControlled:!0})),h.useEffect(()=>{O.current&&(O.current.setPosition(n.x,n.y),console.log("Updated player position to:",n))},[n]),h.useEffect(()=>{if(r&&n){let p;n.y>=0&&n.y<r.length&&n.x>=0&&n.x<r[0].length?p=r[n.y][n.x]:p=getEmptyCell();const u=U(p),f=u.some(b=>[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.RESUME,t.SKILLS,t.SKIP,t.ART,t.PROJECTS,t.DOOR].includes(b));m(f),f&&console.log("Player is on an interactable tile:",u)}},[n,r]),h.useEffect(()=>{const p=()=>{const u=window.innerWidth,f=window.innerHeight,b=u/f,F=u-40,M=f-Rr-40;let T;b>1?T=Math.floor(M/s.height):T=Math.floor(F/s.width),T=Math.min(Math.max(T,Pe),Sr);let y,_;const Y=r[0].length,W=r.length,G=Math.min(me.width,Y),B=Math.min(me.height,W);if(b>1){const K=Math.min(Math.floor(F/Pe),G);y=Math.min(K,G),y=Math.max(y,V.width),_=Math.min(Math.max(Math.floor(y/b),V.height),B)}else _=Math.min(Math.max(Math.floor(B*(1/b)),V.height),B),y=Math.min(Math.max(Math.floor(_*b),V.width),G);(y<V.width||_<V.height)&&(console.warn("Invalid viewport dimensions detected:",{width:y,height:_,minWidth:V.width,minHeight:V.height}),y=V.width,_=V.height),l({width:y,height:_}),c(T)};return p(),window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);const L=Math.floor(s.width/2),R=Math.floor(s.height/2);let d=n.x,g=n.y;g<R&&(g=R);const E=d-L,P=g-R;E+s.width,P+s.height;const I=(p,u,f)=>{if(f>=0&&f<p.length&&u>=0&&u<p[0].length)return p[f][u];const b=Math.max(0,Math.min(u,p[0].length-1)),F=Math.max(0,Math.min(f,p.length-1));return p[F][b]},j=Array(s.height).fill(null).map((p,u)=>Array(s.width).fill(null).map((f,b)=>I(r,b+E,u+P))),x=(p,u)=>{const f=p+E,b=u+P;console.log("Cell clicked at:",{mapX:f,mapY:b,playerPos:n});const F=f===n.x&&b===n.y;if(console.log("Is player position:",F,"playerOnInteractableTile:",A),F&&A){console.log("Clicked on player's position with interactable content");const M=I(r,f,b),T=U(M);console.log("Player cell types:",T),i(f,b);const y=new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,cancelable:!0});window.dispatchEvent(y);return}O.current.isCurrentlyAnimating()||(console.log("Cell clicked for movement:",{x:f,y:b,cell:I(r,f,b)}),O.current.moveTo(f,b,r,(M,T)=>{console.log("Player moved to:",{newX:M,newY:T}),i(M,T)}))};return S.jsx(Kt,{children:S.jsx(Vt,{$cellSize:a,children:j.map((p,u)=>S.jsx(Yt,{children:p.map((f,b)=>{const F=U(f),M=F.some(G=>G===t.WALL||G===t.TREE||G===t.MOUNTAIN),T=b+E===n.x&&u+P===n.y,y=O.current.getAnimationOffset(),_=F.includes(t.PROJECTS)||F.includes(t.DOOR),Y=o&&T&&A,W=T&&A?"pointer":M?"not-allowed":"pointer";return S.jsx(Jt,{$cell:F[0],$isWall:M,$isInteractable:Y,$isSpecialInteraction:_,onClick:()=>x(b,u),style:{cursor:W},children:F.map((G,B)=>G===t.EMPTY||!xe[G]?null:S.jsx("span",{"data-type":G,style:{position:G===D.PLAYER?"absolute":"static",zIndex:G===D.PLAYER?2:1,pointerEvents:"none",transform:G===D.PLAYER&&T?`translate(${y.x*a}px, ${y.y*a}px)`:"none"},children:xe[G]},B))},`${u}-${b}`)})},u))})})},dr=({selectedLocation:r,canInteract:n,statusMessage:o,mapConfig:i,EMOJI_DEFINITIONS:s,onCellClick:l})=>{var A,m;const a=h.useMemo(()=>er(i.mapDefinition),[i.mapDefinition]),c=h.useMemo(()=>{const L=i.title==="Projects Castle";return Object.entries(s).filter(([d])=>d===D.PLAYER?!1:d===t.DOOR?L:(J(d)||d!==t.EMPTY&&d!==t.WALL&&d!=t.MOUNTAIN&&d!=t.TREE)&&a.has(d)).sort((d,g)=>{const[E]=d,[P]=g;if(E===t.DOOR)return-1;if(P===t.DOOR)return 1;const I=!!J(E),j=!!J(P);return I&&!j?-1:!I&&j?1:E.localeCompare(P)})},[s,a,i.title]),O=L=>{if(!l||!i.mapDefinition)return;const R=tr(i.mapDefinition,L);R?(l(R.x,R.y),console.log(`Legend click: Navigating to ${L} at position (${R.x}, ${R.y})`)):console.warn(`Object of type ${L} not found on the map`)};return S.jsxs(S.Fragment,{children:[S.jsx(We,{$position:"top-left",$visible:!!r,children:S.jsx(Ie,{children:r?S.jsxs(S.Fragment,{children:[S.jsx(Xt,{children:r===t.DOOR?"Return to Main Hall":((A=J(r))==null?void 0:A.title)||"Interactive Location"}),S.jsx("p",{children:r===t.DOOR?"Press Enter to go back to the main hall":((m=J(r))==null?void 0:m.description)||"No description available"}),n&&S.jsx("p",{style:{color:L=>L.theme.primary,marginTop:"1rem",textAlign:"left",fontWeight:"bold"},children:"Press Enter to interact"})]}):S.jsx("p",{children:i.description})})}),S.jsx(We,{$position:"top-right",children:S.jsxs(Ie,{$scrollable:!0,style:{height:"100%"},children:[S.jsx(Zt,{children:"Legend"}),c.map(([L,R])=>{const d=J(L),g=L===r;return S.jsxs(qt,{onClick:()=>O(L),title:`Click to find ${L===t.DOOR?"Return to Main Hall":(d==null?void 0:d.title)||"this location"}`,$isSelected:g,children:[S.jsx("span",{className:"description",children:L===t.DOOR?"Return to Main Hall":(d==null?void 0:d.title)||"Interactive Location"}),S.jsx("span",{className:"emoji",children:R})]},L)})]})}),o&&S.jsx(Qt,{$isInteractable:n,children:o})]})},Lr=({playerPos:r,map:n,handleCellClick:o,canInteract:i,selectedLocation:s,handleInteraction:l,onCloseDialog:a,isDialogOpen:c,onManualAction:O})=>{const A=h.useCallback((R,d)=>{if(c)return;O==null||O();const g=r.x+R,E=r.y+d;if(E<0||E>=n.length||g<0||g>=n[E].length)return;U(n[E][g]).some(I=>[t.WALL,t.TREE,t.MOUNTAIN].includes(I))||o(g,E)},[c,r,n,o,O]),m=h.useCallback(()=>{O==null||O(),!c&&i&&s&&l(s)},[c,i,s,l,O]),L=h.useCallback(R=>{if(c){R.key==="Escape"&&a();return}if(!(R.target instanceof Element&&(R.target.closest('input, textarea, select, [contenteditable="true"], [role="menu"]')||(R.key==="Enter"||R.key===" ")&&R.target.closest("button, a")))){if(R.key==="Escape"){O==null||O();return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(R.key)){R.preventDefault();const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[R.key];A(...d)}(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),console.log("Interaction key pressed, canInteract:",i,"selectedLocation:",s),R.key===" "?(console.log("Space key pressed, triggering interaction with current cell"),O==null||O(),o(r.x,r.y)):m())}},[r,o,i,s,m,A,a,c,O]);return h.useEffect(()=>(window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)),[L]),{move:A,interact:m}},Ar=(r,n)=>{const o=h.useRef(null),i=h.useRef(r.mapKey),[s,l]=h.useState(()=>{const x=r.mapDefinition.map(u=>u.map(f=>Array.isArray(f)?[...f]:f)),p=x[r.startPosition.y][r.startPosition.x];return x[r.startPosition.y][r.startPosition.x]=Array.isArray(p)?[...p,D.PLAYER]:[p,D.PLAYER],o.current=r.mapDefinition,x}),[a,c]=h.useState(r.startPosition),[O,A]=h.useState(null),[m,L]=h.useState(!1),[R,d]=h.useState("Use arrow keys to move, Enter to interact"),g=h.useCallback((x,p)=>U(x).find(u=>p.includes(u)),[]),E=h.useCallback((x,p,u=s)=>{if(p<0||p>=u.length||x<0||x>=u[p].length)return null;const f=u[p][x],b=g(f,Object.keys(n).filter(M=>M!==D.PLAYER&&M!==t.WALL&&M!=="undefined"));if(b)return L(!0),A(b),b;const F=g(f,[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.SKIP,t.PROJECTS,t.ART]);return F?(L(!0),A(F),F):Oe(f,t.DOOR)?(console.log("Door detected at position",x,p),L(!0),A(t.DOOR),t.DOOR):Oe(f,t.PROJECTS)?(console.log("Projects castle entrance detected at position",x,p),L(!0),A(t.PROJECTS),t.PROJECTS):null},[s,g,n]),P=h.useCallback((x,p)=>{const u=s.map(T=>T.map(y=>Array.isArray(y)?[...y]:y)),f=u[a.y][a.x];u[a.y][a.x]=U(f).filter(T=>T!==D.PLAYER);const b=u[p][x];u[p][x]=Array.isArray(b)?[...b,D.PLAYER]:[b,D.PLAYER],U(u[p][x]).filter(T=>T!==D.PLAYER).length===1&&(A(null),L(!1)),l(u),c({x,y:p})},[s,a]),I=h.useCallback((x,p)=>{if(x===a.x&&p===a.y)return E(x,p);const u=s[p][x];if(U(u).some(M=>M===t.WALL||M===t.TREE||M===t.MOUNTAIN))return L(!1),A(null),null;const F=E(x,p);return P(x,p),F},[s,a,P,E]),j=(x,p)=>{if(!x||!p||x.length!==p.length)return!0;for(let u=0;u<p.length;u++){if(x[u].length!==p[u].length)return!0;for(let f=0;f<p[u].length;f++){const b=x[u][f],F=p[u][f],M=U(b).filter(y=>y!==D.PLAYER),T=U(F).filter(y=>y!==D.PLAYER);if(M.length!==T.length)return!0;for(let y=0;y<T.length;y++)if(M[y]!==T[y])return!0}}return!1};return h.useEffect(()=>{const x=i.current!==r.mapKey;if(!x&&!j(o.current,r.mapDefinition))return;o.current=r.mapDefinition.map(F=>[...F]),i.current=r.mapKey;const u=r.mapDefinition.map(F=>F.map(M=>Array.isArray(M)?[...M]:M)).map(F=>[...F]);for(let F=0;F<u.length;F++)for(let M=0;M<u[F].length;M++)u[F][M]=U(u[F][M]).filter(T=>T!==D.PLAYER);const f=x||a.y<0||a.y>=u.length||a.x<0||a.x>=u[a.y].length?r.startPosition:a,b=u[f.y][f.x];u[f.y][f.x]=[...U(b),D.PLAYER],l(u),f!==a&&c(f),A(null),L(!1),E(f.x,f.y,u)},[r,a,E]),{map:s,playerPos:a,selectedLocation:O,setSelectedLocation:A,canInteract:m,setCanInteract:L,statusMessage:R,setStatusMessage:d,handleCellClick:I,movePlayer:P,getInteractiveContent:g,checkForInteractables:E}},hr=v.div`
  position: absolute;
  inset: 32px 0 0;
  z-index: 10;
  pointer-events: none;
  color: #172a2b;

  button { pointer-events: auto; font: inherit; cursor: pointer; }
`,ur=v.div`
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
`,ie=v.button`
  border: 1px solid #293e3d;
  border-radius: 2px;
  background: #f5f4ed;
  color: #172a2b;
  padding: 0.4rem 0.65rem;

  &:hover:not(:disabled) { background: #d7e1d4; }
  &:focus-visible { outline: 3px solid #315e79; outline-offset: 2px; }
  &:disabled { opacity: 0.5; cursor: default; }
`,pr=v.div`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  align-items: end;
  gap: 0.75rem;
`,gr=v.div`
  display: grid;
  grid-template-columns: repeat(3, 44px);
  grid-template-rows: repeat(2, 44px);
  gap: 3px;
  button { padding: 0; }
  button:first-child { grid-column: 2; grid-row: 1; }
  button:nth-child(2) { grid-column: 1; grid-row: 2; }
  button:nth-child(3) { grid-column: 2; grid-row: 2; }
  button:nth-child(4) { grid-column: 3; grid-row: 2; }
`;function fr({view:r,onChangeView:n,move:o,interact:i,canInteract:s,location:l,error:a,assetError:c}){return S.jsxs(hr,{children:[l&&S.jsxs(ur,{children:[r==="3d"&&S.jsx("p",{"aria-live":"polite",children:l||""}),a&&S.jsx("p",{role:"alert",children:a}),r==="3d"&&c&&S.jsx("p",{role:"alert",children:c})]}),S.jsxs(pr,{"aria-label":"Game controls",children:[S.jsx(ie,{type:"button",onClick:i,disabled:!s,children:"Interact"}),S.jsxs(gr,{children:[S.jsx(ie,{type:"button","aria-label":"Move up",onClick:()=>o(0,-1),children:"↑"}),S.jsx(ie,{type:"button","aria-label":"Move left",onClick:()=>o(-1,0),children:"←"}),S.jsx(ie,{type:"button","aria-label":"Move down",onClick:()=>o(0,1),children:"↓"}),S.jsx(ie,{type:"button","aria-label":"Move right",onClick:()=>o(1,0),children:"→"})]})]})]})}const mr=180,Er=({map:r,mapDefinition:n,mapKey:o,playerPos:i,handleCellClick:s,enabled:l})=>{const[a,c]=h.useState(null),[O,A]=h.useState(""),m=h.useCallback(()=>{c(null),A("")},[]),L=h.useCallback((R,d)=>{if(!l)return;if(c(null),!Number.isInteger(R)||!Number.isInteger(d)||!r[d]||!r[d][R]||U(r[d][R]).some(Me)){A("That destination is blocked.");return}const g=_e(r,i.x,i.y,R,d);if(!g){A("No path to that destination.");return}A(""),g.length>1&&c({steps:g.slice(1),mapKey:o,mapDefinition:n})},[l,r,n,o,i]);return h.useEffect(()=>{var g;if(!a||!l||a.mapKey!==o||a.mapDefinition!==n)return;const R=a.steps[0];if(!R||Math.abs(R.x-i.x)+Math.abs(R.y-i.y)!==1||!((g=r[R.y])!=null&&g[R.x])||U(r[R.y][R.x]).some(Me))return;const d=setTimeout(()=>{s(R.x,R.y),c(a.steps.length>1?{...a,steps:a.steps.slice(1)}:null)},mr);return()=>clearTimeout(d)},[a,l,o,n,r,i,s]),h.useEffect(()=>{c(null),A("")},[l,o,n]),{navigateTo:L,cancel:m,message:O}},xr=h.lazy(()=>Ot(()=>import("./GameMap3D-0zW7pnVc.js"),__vite__mapDeps([0,1])));class br extends Rt.Component{constructor(n){super(n),this.state={failed:!1}}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(n){console.error("Unable to load the 3D game view:",n),this.props.onUnavailable()}render(){return this.state.failed?null:this.props.children}}const Tr=({mapConfig:r,mapKey:n,onInteract:o,onReturn:i,onResetGame:s,onEnterProject:l,interactiveContent:a=He,isDialogOpen:c,onCloseDialog:O,mediaLoadingStatus:A})=>{var ce,Se;const m=St(),L=h.useRef(null),[R,d]=h.useState("3d"),[g,E]=h.useState(""),[P,I]=h.useState(""),j={mapDefinition:r==null?void 0:r.mapDefinition,mapKey:n,startPosition:(r==null?void 0:r.startPosition)||{x:0,y:0},title:(r==null?void 0:r.title)||"Loading...",description:(r==null?void 0:r.description)||"Loading map..."},{map:x,playerPos:p,selectedLocation:u,setSelectedLocation:f,canInteract:b,setCanInteract:F,statusMessage:M,setStatusMessage:T,handleCellClick:y}=Ar(j,a),_=N=>{var H;if(console.log("Handling interaction with type:",N),N===t.DOOR&&i){console.log("Door interaction detected, calling onReturn"),i();return}if(N===t.PROJECTS&&o){console.log("Projects castle entrance detected, calling onInteract with type:",N),l();return}if([t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.BOOT_HILL,t.MERCHCAST,t.SKIP,t.ART].includes(N)||N===t.RESUME||N===t.SKILLS){o&&(console.log("Location interaction detected, calling onInteract with type:",N),o(N),T("Press Escape to close"));return}if(a[N]){const z=a[N];(H=z.action)!=null&&H.startsWith("http")?window.open(z.action,"_blank"):z.action&&m(z.action),f(null),F(!1),T("Use arrow keys to move, Enter to interact")}},{navigateTo:Y,cancel:W,message:G}=Er({map:x,mapDefinition:j.mapDefinition,mapKey:n,playerPos:p,handleCellClick:y,enabled:R==="3d"&&!c}),{move:B,interact:K}=Lr({playerPos:p,map:x,handleCellClick:y,canInteract:b,selectedLocation:u,handleInteraction:_,onCloseDialog:O,isDialogOpen:c,onManualAction:W}),X=()=>{E("The 3D view could not be displayed. The classic view is available instead."),d("classic")},ne=(N,$)=>{c||(N===p.x&&$===p.y?(W(),K()):Y(N,$))},le=u===t.PROJECTS?"Projects Castle":u===t.DOOR?"Return to Main Hall":((ce=J(u))==null?void 0:ce.title)||((Se=a[u])==null?void 0:Se.title);return h.useEffect(()=>{L.current&&L.current.focus()},[]),h.useEffect(()=>{A!=null&&A.isLoading&&j.title==="Projects Castle"&&T(`Loading project media: ${A.progress}%`)},[A,j.title]),S.jsxs(zt,{children:[R==="classic"&&S.jsx(dr,{selectedLocation:u,canInteract:b,statusMessage:M,mapConfig:j,EMOJI_DEFINITIONS:xe,onCellClick:(N,$)=>{const H=y(N,$);if(H)if(H===t.DOOR)T("Press Enter to return to Main Hall");else{const z=J(H);z?T(`Press Enter to view ${z.title}`):a[H]?T(`Press Enter to visit ${a[H].title||"this location"}`):T("Press Enter to interact")}else $>=0&&$<x.length&&N>=0&&N<x[$].length&&Oe(U(x[$][N]),t.WALL)||T("Use arrow keys to move, Enter to interact")},mediaLoadingStatus:A}),R==="classic"?S.jsx(Or,{map:x,playerPos:p,canInteract:b,onCellClick:(N,$)=>{const H=y(N,$);if(H)if(H===t.DOOR)T("Press Enter to return to Main Hall");else{const z=J(H);z?T(`Press Enter to view ${z.title}`):a[H]?T(`Press Enter to visit ${a[H].title||"this location"}`):T("Press Enter to interact")}else $>=0&&$<x.length&&N>=0&&N<x[$].length&&Oe(U(x[$][N]),t.WALL)||T("Use arrow keys to move, Enter to interact")},mediaLoadingStatus:A}):S.jsx(br,{onUnavailable:X,children:S.jsx(h.Suspense,{fallback:S.jsx("div",{role:"status",children:"Loading 3D game view..."}),children:S.jsx(xr,{mapDefinition:j.mapDefinition,playerPos:p,onCellClick:ne,onUnavailable:X,onAssetError:I})})}),S.jsx(fr,{view:R,onChangeView:()=>{E(""),d(R==="3d"?"classic":"3d")},move:B,interact:K,canInteract:b&&!c,location:G||(b&&le?`${le}: press Enter or Interact.`:""),error:g,assetError:P})]})},Gr=v.div`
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
`,Fr=v.div`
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
`,yr=v.button`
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
`,Mr=v.h2`
    font-size: 2rem;
    margin-bottom: 1rem;
    color: ${r=>r.theme.text};
`,Wr=v.div`
    font-style: italic;
    color: ${r=>r.theme.text}aa;
    margin-bottom: 1rem;
`,Ir=v.div`
    color: ${r=>r.theme.text}88;
    margin-bottom: 1.5rem;
`;v.p`
    line-height: 1.6;
    margin-bottom: 1.5rem;
    color: ${r=>r.theme.text};
`;const Ee=v.div`
    margin: 1.5rem 0;
    width: 100%;
    
    /* For media sections, extend to the edges */
    &.media-section {
        margin-left: -2rem;
        margin-right: -2rem;
        width: calc(100% + 4rem);
    }
`,je=v.h3`
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: ${r=>r.theme.text};
`,ke=v.ul`
    list-style-type: disc;
    margin-left: 1.5rem;
    color: ${r=>r.theme.text};
`,vr=v.div`
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
    flex-wrap: wrap;
`,Nr=v.a`
    padding: 0.5rem 1rem;
    background: ${r=>r.theme.primary};
    color: white;
    text-decoration: none;
    border-radius: 4px;
    
    &:hover {
        opacity: 0.9;
    }
`,wr=v.div`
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
`,Pr=({project:r,onClose:n,mediaLoadingStatus:o})=>{if(!r)return null;const i=o==null?void 0:o.isLoading,s=(o==null?void 0:o.progress)||0;return S.jsx(Gr,{onClick:n,children:S.jsxs(Fr,{onClick:l=>l.stopPropagation(),children:[S.jsx(yr,{onClick:n,children:"×"}),S.jsx(Mr,{children:r.title}),r.role&&S.jsx(Wr,{children:r.role}),r.date&&S.jsx(Ir,{children:r.date}),i&&S.jsxs(wr,{progress:s,children:[S.jsxs("p",{children:["Loading media assets: ",s,"%"]}),S.jsx("div",{className:"progress-bar",children:S.jsx("div",{className:"progress-fill"})})]}),r.media&&r.media.length>0&&S.jsx(Ee,{className:"media-section",children:S.jsx(dt,{media:r.media,isLoading:i,loadingProgress:s,project:r})}),r.features&&S.jsxs(Ee,{children:[S.jsx(je,{children:"Key Features"}),S.jsx(ke,{children:r.features.map((l,a)=>S.jsx("li",{children:l},a))})]}),r.achievements&&S.jsxs(Ee,{children:[S.jsx(je,{children:"Achievements"}),S.jsx(ke,{children:r.achievements.map((l,a)=>S.jsx("li",{children:l},a))})]}),r.links&&S.jsx(vr,{children:Object.entries(r.links).map(([l,a])=>S.jsxs(Nr,{href:a,target:"_blank",rel:"noopener noreferrer",children:["View on ",l.charAt(0).toUpperCase()+l.slice(1)]},l))})]})})},jr=v(wt)`
  .MuiPaper-root {
    background: ${r=>r.theme.background};
    color: ${r=>r.theme.text};
  }
`,kr=({section:r,onClose:n})=>{const o=r===t.RESUME,i=o?"experience-title":"skills-title";return S.jsxs(jr,{open:!0,onClose:n,"aria-labelledby":i,maxWidth:"md",fullWidth:!0,children:[S.jsx(_t,{id:i,children:o?"Resume":"Skills"}),S.jsx(Lt,{"aria-label":"Close",onClick:n,sx:{position:"absolute",right:8,top:8,color:"inherit"},children:S.jsx(At,{})}),S.jsx(Dt,{dividers:!0,children:o?S.jsx(ht,{}):S.jsx(ut,{})})]})},Cr=r=>({puzzle_maker:"puzzleMaker",time_travelers:"timeTravelers",boot_hill:"bootHill",merchcast:"merchcast",vorbiter:"vorbiter",skip:"skip",art:"art"})[r]||r,k={width:20,height:20},ae={BSD_DUNGEON:"bsd_dungeon",PERLIN_LANDSCAPE:"perlin_landscape"},ue={[t.PUZZLE_MAKER]:.02,[t.VORBITER]:.02,[t.TIME_TRAVELERS]:.02,[t.PROJECTS]:.03,[t.DOOR]:.02,[t.GITHUB]:.01,[t.LINKEDIN]:.01,[t.TWITTER]:.01,[t.TREE]:.15,[t.MOUNTAIN]:.05,[t.WALL]:0,[t.ART]:.01,[t.SKIP]:.01},Be={},ze=(r=ae.BSD_DUNGEON,n={},o=ue,i=Be)=>{let s;switch(r){case ae.BSD_DUNGEON:s=Hr(n,o);break;case ae.PERLIN_LANDSCAPE:s=Vr(n,o);break;default:throw new Error(`Unknown map generation algorithm: ${r}`)}const l=Ur(s);return $r(s,i,l),{title:`Generated ${r.replace("_"," ")} Map`,description:`A randomly generated map using the ${r.replace("_"," ")} algorithm.`,mapDefinition:s,startPosition:l}},Ur=r=>{let n={x:Math.floor(k.width/2),y:Math.floor(k.height/2)};for(let o=0;o<r.length;o++)for(let i=0;i<r[o].length;i++){const s=r[o][i];if(!s.some(l=>l===t.WALL||l===t.MOUNTAIN||l===t.TREE)&&!s.includes(e.WATER))return{x:i,y:o}}return n},Dr=(r,n)=>{if(r.length>1)return!1;const o=r[0];return n===t.TREE||n===t.MOUNTAIN?o===e.GRASS:n===t.WALL?o===e.FLOOR||o===e.GRASS:o===e.WATER?!1:o===e.FLOOR||o===e.GRASS},Ke=(r,n)=>{for(let o=0;o<r.length;o++)for(let i=0;i<r[o].length;i++){if(i===0||o===0||i===r[o].length-1||o===r.length-1)continue;const s=r[o][i];for(const[l,a]of Object.entries(n))if(!(a<=0)&&Math.random()<a&&Dr(s,l)){const c=s[0];r[o][i]=[[c,l]];break}}},$r=(r,n,o)=>{if(!(!n||Object.keys(n).length===0))for(let i=0;i<r.length;i++)for(let s=0;s<r[i].length;s++){if(s===0||i===0||s===r[i].length-1||i===r.length-1||s===o.x&&i===o.y)continue;const l=r[i][s];if(!l.some(a=>a===t.WALL||a===t.MOUNTAIN||a===t.TREE)&&!l.includes(e.WATER)){for(const[a,c]of Object.entries(n))if(!(c<=0||a===D.PLAYER)&&Math.random()<c){const O=l[0],A=l.slice(1);r[i][s]=[[O,...A,a]];break}}}},Hr=(r={},n=ue)=>{const{roomAttempts:o=50,minRoomSize:i=3,maxRoomSize:s=8,corridorDensity:l=.7,useObjectDistribution:a=!0}=r,c=Array(k.height).fill().map(()=>Array(k.width).fill().map(()=>[[e.FLOOR,t.WALL]]));_r(c);const O=Br(c,o,i,s);return zr(c,O,l),a?Ke(c,n):Kr(c),c},_r=r=>{for(let n=0;n<k.width;n++)r[0][n]=[[e.FLOOR,t.WALL]],r[k.height-1][n]=[[e.FLOOR,t.WALL]];for(let n=0;n<k.height;n++)r[n][0]=[[e.FLOOR,t.WALL]],r[n][k.width-1]=[[e.FLOOR,t.WALL]]},Br=(r,n,o,i)=>{const s=[];for(let l=0;l<n;l++){const a=Math.floor(Math.random()*(i-o+1))+o,c=Math.floor(Math.random()*(i-o+1))+o,O=Math.floor(Math.random()*(k.width-a-2))+1,A=Math.floor(Math.random()*(k.height-c-2))+1;let m=!1;for(const L of s)if(O<=L.x+L.width+1&&O+a+1>=L.x&&A<=L.y+L.height+1&&A+c+1>=L.y){m=!0;break}if(!m){for(let L=A;L<A+c;L++)for(let R=O;R<O+a;R++)r[L][R]=[[e.FLOOR]];s.push({x:O,y:A,width:a,height:c})}}return s},zr=(r,n,o)=>{if(n.length<2)return;for(let s=0;s<n.length-1;s++){if(Math.random()>o)continue;const l=n[s],a=n[s+1],c=Math.floor(l.x+l.width/2),O=Math.floor(l.y+l.height/2),A=Math.floor(a.x+a.width/2),m=Math.floor(a.y+a.height/2),L=Math.min(c,A),R=Math.max(c,A);for(let E=L;E<=R;E++)r[O][E][0].includes(t.WALL)&&(r[O][E]=[[e.FLOOR]]);const d=Math.min(O,m),g=Math.max(O,m);for(let E=d;E<=g;E++)r[E][A][0].includes(t.WALL)&&(r[E][A]=[[e.FLOOR]])}const i=Math.floor(n.length*o);for(let s=0;s<i;s++){const l=n[Math.floor(Math.random()*n.length)],a=n[Math.floor(Math.random()*n.length)];if(l===a)continue;const c=Math.floor(l.x+l.width/2),O=Math.floor(l.y+l.height/2),A=Math.floor(a.x+a.width/2),m=Math.floor(a.y+a.height/2),L=Math.sign(A-c),R=Math.sign(m-O);let d=c,g=O;if(Math.random()>.5){for(;d!==A;)r[g][d][0].includes(t.WALL)&&(r[g][d]=[[e.FLOOR]]),d+=L;for(;g!==m;)r[g][d][0].includes(t.WALL)&&(r[g][d]=[[e.FLOOR]]),g+=R}else{for(;g!==m;)r[g][d][0].includes(t.WALL)&&(r[g][d]=[[e.FLOOR]]),g+=R;for(;d!==A;)r[g][d][0].includes(t.WALL)&&(r[g][d]=[[e.FLOOR]]),d+=L}}},Kr=r=>{const n=[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.PROJECTS,t.DOOR],o=Math.floor(Math.random()*3)+3;for(let i=0;i<o;i++){let s,l,a=0;do s=Math.floor(Math.random()*(k.width-2))+1,l=Math.floor(Math.random()*(k.height-2))+1,a++;while((r[l][s][0].includes(t.WALL)||r[l][s].length>1)&&a<100);if(a<100){const c=n[Math.floor(Math.random()*n.length)];r[l][s]=[[e.FLOOR,c]]}}},Vr=(r={},n=ue)=>{const{waterLevel:o=.3,mountainLevel:i=.7,treeDensity:s=.15,objectDensity:l=.05,scale:a=.1,useObjectDistribution:c=!0}=r,O=Array(k.height).fill().map(()=>Array(k.width).fill().map(()=>[[e.GRASS]])),A=Yr(k.width,k.height,a);for(let m=0;m<k.height;m++)for(let L=0;L<k.width;L++){const R=A[m][L];if(L===0||m===0||L===k.width-1||m===k.height-1){O[m][L]=[[e.GRASS,t.MOUNTAIN]];continue}if(R<o)O[m][L]=[[e.WATER]];else if(R>i)O[m][L]=[[e.GRASS,t.MOUNTAIN]];else if(!c&&R>o+.1&&R<i-.1&&Math.random()<s)O[m][L]=[[e.GRASS,t.TREE]];else if(!c&&R>o+.2&&R<i-.2&&Math.random()<l){const d=[t.PUZZLE_MAKER,t.VORBITER,t.TIME_TRAVELERS,t.PROJECTS,t.GITHUB,t.LINKEDIN],g=d[Math.floor(Math.random()*d.length)];O[m][L]=[[e.GRASS,g]]}}return c&&Ke(O,n),O},Yr=(r,n,o)=>{const i=Array(n).fill().map(()=>Array(r).fill(0));for(let s=0;s<n;s++)for(let l=0;l<r;l++){let a=0,c=1,O=o,A=0;for(let m=0;m<4;m++)a+=c*Jr(l*O,s*O),A+=c,c*=.5,O*=2;i[s][l]=a/A}return i},Jr=(r,n)=>(Math.sin(r*.7+n*1.3)+Math.sin(r*1.1-n*.9)*.8+Math.sin(r*.3+n*2.5)*.4+Math.sin(r*2.9-n*.5)*.2)/3,Ve=r=>{const n={},o=new Set;for(let i=0;i<r.length;i++)for(let s=0;s<r[i].length;s++){const l=r[i][s];if(l.length<=1)continue;const a=l.slice(1);for(const c of a)o.add(c),n[c]||(n[c]=[]),n[c].push({x:s,y:i})}return{objectPositions:n,objectTypes:Array.from(o)}},Ye=r=>{const n={};for(const o of r)n[o]=1;return n},Zr=()=>{const r=w.mainHall,{objectTypes:n}=Ve(r.mapDefinition),o=Ye(n),i={waterLevel:.3,mountainLevel:.7,treeDensity:.15,scale:.1,useObjectDistribution:!0},s=ze(ae.PERLIN_LANDSCAPE,i,o);return s.title=r.title||"Main Hall",s.description=r.description||"The central area of the portfolio.",Je(s.mapDefinition,r.startPosition)&&(s.startPosition=r.startPosition),s},Xr=()=>{const r=w.projectsCastle,{objectTypes:n}=Ve(r.mapDefinition),o=Ye(n),i={roomAttempts:20,minRoomSize:2,maxRoomSize:5,corridorDensity:.9,useObjectDistribution:!0},s=ze(ae.BSD_DUNGEON,i,o);return s.title=r.title||"Projects Castle",s.description=r.description||"Explore the various chambers to discover different projects.",Je(s.mapDefinition,r.startPosition)&&(s.startPosition=r.startPosition),s},Je=(r,n)=>{const{x:o,y:i}=n;if(i<0||i>=r.length||o<0||o>=r[0].length)return!1;const s=r[i][o];return!(s.some(l=>l===t.WALL||l===t.MOUNTAIN||l===t.TREE)||s.includes(e.WATER))},qr=()=>{const r=Zr();w.mainHall=r;const n=Xr();return w.projectsCastle=n,console.log("Maps regenerated successfully"),{mainHall:r,projectsCastle:n}},Qr={regenerateMaps:!1,regenerateOnNewSession:!1,regenerationInterval:null,preservePlayerPosition:!0,lastRegeneration:null},pe=()=>{const r=re("gameInitSettings",null),n={...Qr,...r};return console.log("Retrieved initialization settings:",n),n},en=r=>{const o={...pe(),...r};return console.log("Saving initialization settings:",o),Re("gameInitSettings",o),o},tn=(r=null)=>{const n=r||pe();if(console.log("Checking if maps should be regenerated:",n),n.regenerateMaps)return console.log("Maps will be regenerated because regenerateMaps is true"),!0;if(n.regenerateOnNewSession){const o=re("lastGameSession",null),i=new Date().toISOString();if(console.log("Checking new session regeneration:",{regenerateOnNewSession:n.regenerateOnNewSession,lastSession:o,currentSession:i}),!o||new Date(i)-new Date(o)>36e5)return Re("lastGameSession",i),console.log("Maps will be regenerated because this is a new session"),!0}if(n.regenerationInterval&&n.lastRegeneration){const o=new Date,i=new Date(n.lastRegeneration),s=n.regenerationInterval,l=s*60*60*1e3;if(console.log("Checking interval regeneration:",{regenerationInterval:n.regenerationInterval,lastRegeneration:n.lastRegeneration,timeSinceLastRegen:(o-i)/(60*60*1e3)+" hours",intervalHours:s}),o-i>l)return console.log("Maps will be regenerated because the interval has passed"),!0}return console.log("Maps will not be regenerated based on current settings"),!1},rn=async({settings:r=null,onComplete:n=()=>{},setCurrentMap:o=null,setMapConfig:i=null})=>{console.log("Initializing maps with options:",{hasSettings:!!r,hasSetCurrentMap:!!o,hasSetMapConfig:!!i});const s=r||pe(),l=tn(s);if(console.log("Should regenerate maps:",l),l){console.log("Regenerating maps during initialization...");try{const a=qr();console.log("Maps regenerated successfully:",Object.keys(a));const c=en({lastRegeneration:new Date().toISOString(),regenerateMaps:!1});if(console.log("Updated settings after regeneration:",c),o&&i){const A=re("gameState",{currentMap:"mainHall"}).currentMap||"mainHall";console.log("Updating current map configuration:",A),i(a[A])}return n(a),a}catch(a){return console.error("Error regenerating maps during initialization:",a),n(null,a),null}}else return console.log("Skipping map regeneration during initialization"),n(null),null},Te={mapGeneratorDefaults:{objectProbabilities:ue,characterProbabilities:Be},gameInitDefaults:pe(),mapConfigs:{mainHall:{dimensions:w.mainHall.mapDefinition?{width:w.mainHall.mapDefinition[0].length,height:w.mainHall.mapDefinition.length}:null,startPosition:w.mainHall.startPosition,title:w.mainHall.title,description:w.mainHall.description},projectsCastle:{dimensions:w.projectsCastle.mapDefinition?{width:w.projectsCastle.mapDefinition[0].length,height:w.projectsCastle.mapDefinition.length}:null,startPosition:w.projectsCastle.startPosition,title:w.projectsCastle.title,description:w.projectsCastle.description}}},Ce=async()=>{console.log("Exporting default settings to JSON files...");const r={success:!0,exported:[],errors:[]};try{for(const[n,o]of Object.entries(Te))try{const i=JSON.stringify(o,null,2),s=new Blob([i],{type:"application/json"}),l=URL.createObjectURL(s),a=document.createElement("a");a.href=l,a.download=`${n}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(l),console.log(`Exported ${n}.json successfully`),r.exported.push(n)}catch(i){console.error(`Error exporting ${n}.json:`,i),r.errors.push({name:n,error:i.message}),r.success=!1}console.log("Default settings:",Te)}catch(n){console.error("Error exporting settings:",n),r.success=!1,r.errors.push({name:"general",error:n.message})}return r},Ue=()=>{console.log("=== DEFAULT SETTINGS ===");for(const[r,n]of Object.entries(Te))console.log(`
--- ${r} ---`),console.log(JSON.stringify(n,null,2));console.log(`
=== END DEFAULT SETTINGS ===`)},nn=()=>{const r=[];return w||r.push("MAPS configuration not loaded"),t||r.push("OBJECTS not loaded"),ee||r.push("projectsData not loaded"),ee&&(typeof ee!="object"||Object.keys(ee).length===0)&&r.push("projectsData is empty or invalid format"),r.length>0?(console.error("Initialization errors:",r),{valid:!1,errors:r}):{valid:!0,errors:[]}},Ze=h.forwardRef(({currentLayout:r,currentTheme:n,onThemeChange:o},i)=>{const[s,l]=h.useState("mainHall"),[a,c]=h.useState(!1),[O,A]=h.useState(null),[m,L]=h.useState(null),[R,d]=h.useState(null),[g,E]=h.useState(!1),[P,I]=h.useState(w.mainHall),[j,x]=h.useState({isLoading:!1,progress:0,loaded:0,total:0}),[p,u]=h.useState({isRegenerating:!1,message:""}),[f,b]=h.useState(!1),F=h.useMemo(()=>({...P,layout:r,theme:n,onThemeChange:o}),[P,r,n,o]);h.useMemo(()=>w[s]||w.mainHall,[s]),h.useEffect(()=>{(async()=>{try{re("exportSettingsOnLaunch",!0)&&!f&&(console.log("Exporting default settings on launch..."),Ue(),re("exportSettingsToJson",!1)&&await Ce(),b(!0),Re("exportSettingsOnLaunch",!1))}catch(G){console.error("Error exporting default settings:",G)}})()},[f]),h.useEffect(()=>{(()=>{try{const G=re("gameState",null);G&&G.currentMap&&(l(G.currentMap),w[G.currentMap]&&I(w[G.currentMap]))}catch(G){console.warn("Error loading saved game state:",G)}})()},[]),h.useEffect(()=>(!a&&!O&&(async()=>{try{const G=nn();if(!G.valid){A(G.errors.join(", "));return}x({isLoading:!0,progress:0,loaded:0,total:0});const B=gt(K=>{x(K)},200);u({isRegenerating:!0,message:"Checking map regeneration settings..."}),await rn({setCurrentMap:l,setMapConfig:I,onComplete:(K,X)=>{X?(console.error("Map regeneration error:",X),u({isRegenerating:!1,message:`Map regeneration error: ${X.message}`})):K?(console.log("Maps regenerated successfully:",Object.keys(K)),u({isRegenerating:!1,message:"Maps regenerated successfully"})):u({isRegenerating:!1,message:""})}}),await ft(B),c(!0)}catch(G){console.error("Game initialization error:",G),A(G.message||"Failed to initialize game")}})(),()=>{}),[a,O]),h.useEffect(()=>{const W=pt(()=>{try{Re("gameState",{currentMap:s,lastSaved:new Date().toISOString()})}catch(G){console.warn("Error saving game state:",G)}},500);return W(),()=>{W.cancel()}},[s]),h.useImperativeHandle(i,()=>({handleResetGame:()=>{Y()},exportSettings:async()=>{try{return Ue(),await Ce()}catch(W){return console.error("Error exporting settings:",W),{success:!1,error:W.message}}}}));const M=h.useMemo(()=>W=>{console.log("Project interaction with cell type:",W);const G=Cr(W);G&&ee[G]?(L(G),E(!0)):(E(!1),L(null))},[]),T=h.useMemo(()=>()=>{E(!1),d(null)},[]),y=h.useMemo(()=>()=>{l("mainHall"),I(w.mainHall)},[]),_=h.useMemo(()=>()=>{l("projectsCastle"),I(w.projectsCastle)},[]),Y=h.useMemo(()=>()=>{console.log("Resetting game..."),l("mainHall"),I(w.mainHall),L(null),d(null),E(!1);try{localStorage.removeItem("gameState")}catch(W){console.warn("Error clearing game state:",W)}},[]);return O?S.jsxs("div",{style:{padding:"20px",textAlign:"center"},children:[S.jsx("h2",{children:"Failed to initialize game"}),S.jsx("p",{children:O}),S.jsx("button",{onClick:()=>window.location.reload(),children:"Retry"})]}):a?S.jsxs(S.Fragment,{children:[S.jsx(Tr,{mapConfig:F,mapKey:s,onInteract:W=>{W===t.RESUME||W===t.SKILLS?(d(W),E(!0)):M(W)},onReturn:y,onEnterProject:_,isDialogOpen:g,onCloseDialog:T}),g&&R&&S.jsx(kr,{section:R,onClose:T}),g&&!R&&m&&S.jsx(Pr,{project:ee[m],onClose:T})]}):S.jsxs("div",{style:{padding:"20px",textAlign:"center"},children:[S.jsx("h2",{children:"Loading Game..."}),p.isRegenerating&&S.jsx("div",{style:{marginBottom:"20px"},children:S.jsx("p",{children:p.message})}),S.jsxs("p",{children:["Loading media: ",Math.round(j.progress),"%"]}),S.jsx("div",{style:{width:"100%",height:"20px",backgroundColor:"#eee",borderRadius:"10px",overflow:"hidden"},children:S.jsx("div",{style:{width:`${j.progress*100}%`,height:"100%",backgroundColor:"#4CAF50",transition:"width 0.3s ease"}})})]})});Ze.displayName="GameApp";const sn=Object.freeze(Object.defineProperty({__proto__:null,default:Ze},Symbol.toStringTag,{value:"Module"}));export{sn as G,t as O,e as T};
