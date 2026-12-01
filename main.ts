import * as fs from 'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const X=v=>v!==null&&typeof v==='object';
const[V,D,R,NM,NA,NU,CI]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const tn=v=>typeof v==='number';const ts=v=>typeof v==='string';const tb=v=>typeof v==='boolean';
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>tn(v)?v:v===null?0:X(v)?v:tb(v)?v?1:0:(m=>m?m[2]==='%'?+m[1]/100:+m[1]:V)(NR.exec(v));
const W=v=>ts(v)?v:X(v)?v:v===null?'':tb(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>tb(v)?v:X(v)?v:v===null?false:tn(v)?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V;
const K=v=>tn(v)?0:ts(v)?1:2;
const nz=(x,y)=>x===null?(tn(y)?0:ts(y)?'':false):x;
const CP=(a,b)=>{a=nz(a,b);b=nz(b,a);const d=K(a)-K(b);if(d)return d<0?-1:1;if(K(a)===1){const x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)};
const TK=new RegExp('\\s*(?:(\\d+(?:\\.\\d+)?)|("(?:[^"]|"")*")|(\\$?[A-Z]\\$?[1-9]\\d{0,2}(?::\\$?[A-Z]\\$?[1-9]\\d{0,2})?)(?![\\w.(])|([A-Za-z_][\\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))','y');
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);let i=0;const is=o=>t[i]&&t[i][5]===o;
function pr(){const q=t[i++];if(!q)throw 0;if(q[1]!==undefined)return[0,+q[1]];if(q[2]!==undefined)return[0,q[2].slice(1,-1).replaceAll('""','"')];if(q[3]!==undefined){const z=q[3].replaceAll('$','').split(':'),a=A(z[0]),b=z[1]?A(z[1]):a;if(!z[1])return[1,a[0],a[1]];return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(q[4]!==undefined){const w=q[4].toUpperCase();if(is('(')){i++;const a=[];if(!is(')')){a.push(nx());while(is(',')){i++;a.push(nx())}}if(!is(')'))throw 0;i++;return[4,w,a]}if(w==='TRUE')return[0,true];if(w==='FALSE')return[0,false];return[3,w]}if(q[5]==='('){const z=nx();if(!is(')'))throw 0;i++;return z}throw 0}
const un=()=>{if(is('-')||is('+')){const o=t[i++][5];return[5,o,un()]}return pr()};const pc=()=>{let a=un();while(is('%')){i++;a=[6,a]}return a};const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5])){const u=t[i++][5];a=[7,u,a,n()]}return a};const nx=['^','*/','+-','&','<><=>='].reduce(bn,pc);const r=nx();if(i<t.length)throw 0;return r;
}
function S(x){
const g=[];for(const l of x.split('\n')){if(!l)continue;const t=l.indexOf('\t'),r=l.slice(0,t),s=l.slice(t+1),q=A(r),c=q[0],n=q[1];let z;if(s[0]==='='){let a;try{a=P(s.slice(1))}catch{a=[3,'']}z={f:1,c,r:n,v:undefined,a,s:r}}else z={f:0,c,r:n,v:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,s:r};g[n*32+c]=z}
const fs=g.filter(v=>v&&v.f);let d;const w=n=>{if(n[0]===1){const z=g[n[2]*32+n[1]];if(z&&z.f)d.push(z)}else if(n[0]===2){for(const z of fs)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])d.push(z)}else if(n[0]===7){w(n[2]);w(n[3])}else if(n[0]===4){for(const a of n[2])w(a)}else if(n[0]===5)w(n[2]);else if(n[0]===6)w(n[1])};for(const f of fs){d=[];w(f.a);f.d=d}
for(const f of fs){const st=[...f.d];while(st.length){const z=st.pop();if(z===f){f.y=1;break}if(z.m!==f){z.m=f;for(const u of z.d)st.push(u)}}}
function G(c,r){const z=g[r*32+c];if(!z)return null;if(!z.f)return z.v;if(z.y)return CI;if(z.v===undefined){z.v=ev(z.a);if(z.v===null)z.v=0}return z.v}
function J(n){return n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null}
function C(q){const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||K(x)!==K(v))continue;const o=CP(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f}
const Z=v=>X(v)?v:Math.trunc(v);function H(a,l){const t=W(ev(a[0]));if(X(t))return t;const n=a[1]?Z(N(ev(a[1]))):1;if(X(n))return n;return l?t.slice(0,n):t.slice(-n||t.length)}
const Q=Date.UTC(1899,11,30);function DP(a,k){let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date(Q+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function Ag(a,o){const x=[];for(const n of a){const q=J(n);if(q!==null){for(const v of C(q)){if(X(v))return v;if(tn(v))x.push(v)}}else{const v=N(ev(n));if(X(v))return v;x.push(v)}}let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(o===2?v<m:v>m)m=v}if(o===0)return s;if(o===1)return x.length?s/x.length:D;return m}
function VM(a,v){const x=ev(a[0]);if(X(x))return x;if(x===null)return NA;const q=J(a[1]);if(!q)return V;if(v){const c=Z(N(ev(a[2])));if(X(c))return c;const p=a[3]?B(ev(a[3])):true;if(X(p))return p;if(c>q[3]-q[1]+1)return R;const k=L(x,(q[3]=q[1],C(q)),p?1:0);return k<0?NA:G(q[1]+c-1,q[2]+k)}let t=1;if(a[2]){t=Z(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}const k=L(x,C(q),t);return k<0?NA:k+1}
const M={SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=J(x);if(q!==null){for(const v of C(q))if(tn(v))n++}else{const v=ev(x);n+=tn(v)||tb(v)||ts(v)&&!X(N(v))}}return n},
IF:a=>{const c=B(ev(a[0]));return X(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>VM(a,1),
INDEX:a=>{const q=J(a[0]);if(!q)return V;let r=Z(N(ev(a[1])));if(X(r))return r;let c=a[2]?Z(N(ev(a[2]))):q[2]===q[4]&&q[3]>q[1]?r:1;if(X(c))return c;if(!a[2]&&q[2]===q[4]&&q[3]>q[1])r=1;if(r<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>VM(a,0),
CONCAT:a=>{let s='';for(const x of a){const q=J(x);for(const v of q!==null?C(q):[ev(x)]){const t=W(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>H(a,true),RIGHT:a=>H(a,false),
LEN:a=>{const t=W(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{const p=a.map(x=>Z(N(ev(x))));const b=p.find(X);if(b)return b;const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=Math.round((Date.UTC(y,m-1,d)-Q)/864e5);return s<61||s>2958465?NU:s},
YEAR:a=>DP(a,0),MONTH:a=>DP(a,1),DAY:a=>DP(a,2)};
function ev(n){const k=n[0];if(k===0)return n[1];if(k===1)return G(n[1],n[2]);if(k===2)return V;if(k===3)return NM;if(k===5){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0}if(k===6){const x=N(ev(n[1]));return X(x)?x:x/100}if(k===4)return Object.hasOwn(M,n[1])?M[n[1]](n[2]):NM;const o=n[1],a=ev(n[2]),c=ev(n[3]);if(o==='&'){const s=W(a);if(X(s))return s;const t=W(c);return X(t)?t:s+t}if('+-*/^'.includes(o)){const x=N(a);if(X(x))return x;const z=N(c);if(X(z))return z;if(o==='^'){if(x===0&&z===0)return NU;if(x===0&&z<0)return D;const p=x**z;return p!==p?NU:p}return o==='/'?z===0?D:x/z:{'+':x+z,'-':x-z,'*':x*z}[o]}if(X(a))return a;if(X(c))return c;const d=CP(a,c);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const y=v=>X(v)?v.e:ts(v)?JSON.stringify(v):tb(v)?v?'TRUE':'FALSE':v===null?'0':String(v||0);return fs.map(z=>z.s+'\t'+y(G(z.c,z.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
