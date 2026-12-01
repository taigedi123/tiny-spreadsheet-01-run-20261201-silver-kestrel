import*as fs from'node:fs';const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';const X=v=>v?.e!==undefined;const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const A=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});const Q=Date.UTC(1899,11,30);function P(s){
const t=[];let m;K.lastIndex=0;while(K.lastIndex<s.length){m=K.exec(s);if(!m)break;t.push(m)}
let i=0;const is=v=>t[i]&&t[i][5]===v;const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5])){const u=t[i++][5];a={k:7,o:u,a,b:n()}}return a};const pr=()=>{
const q=t[i++];if(!q)throw 0;if(q[1]!==undefined)return{k:0,v:+q[1]};if(q[2]!==undefined)return{k:0,v:q[2].slice(1,-1).replaceAll('""','"')};if(q[3]!==undefined){const z=q[3].replaceAll('$','').split(':'),a=A(z[0]);if(!z[1])return{k:1,c:a.c,r:a.r};const b=A(z[1]);return{k:2,c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}}
if(q[4]!==undefined){const w=q[4].toUpperCase();if(is('(')){i++;const a=[];if(!is(')')){a.push(nx());while(is(',')){i++;a.push(nx())}}if(!is(')'))throw 0;i++;return{k:5,n:w,a}}
if(w==='TRUE'||w==='FALSE')return{k:0,v:w==='TRUE'};return{k:6,v:w}}
if(q[5]==='('){const z=nx();if(!is(')'))throw 0;i++;return z}
throw 0};const un=()=>{if(is('-')||is('+')){const o=t[i++][5];return{k:8,o,a:un()}}return pr()};const pc=()=>{let a=un();while(is('%')){i++;a={k:9,a}}return a};const nx=['^','*/','+-','&','<><=>='].reduce(bn,pc);const r=nx();if(i<t.length)throw 0;return r}
function S(x){
const[u1,u2,u3,u4,u5,u6,u7]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));const tn=v=>typeof v==='number',ts=v=>typeof v==='string',tb=v=>typeof v==='boolean';const at=[];for(const l of x.split('\n')){
if(!l)continue;const t=l.indexOf('\t'),R=l.slice(0,t),s=l.slice(t+1),{c,r}=A(R);let z,a;if(s[0]==='='){try{a=P(s.slice(1))}catch{a={k:6}}z={f:1,c,r,a,ref:R,v:undefined}}
else z={f:0,c,r,v:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};at[r*32+c]=z}
const fs=at.filter(v=>v&&v.f);for(const f of fs){
const s=[];const w=n=>{
if(n.k===1){const g=at[n.r*32+n.c];if(g&&g.f)s.push(g)}
else if(n.k===2){for(const g of fs)if(g.c>=n.c1&&g.c<=n.c2&&g.r>=n.r1&&g.r<=n.r2)s.push(g)}
else{const a=n.k===7?[n.a,n.b]:n.k===5?n.a:n.a?[n.a]:[];for(const x of a)w(x)}};w(f.a);f.d=s}
let mk=0;for(const f of fs){mk++;const st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.i=1;break}if(w.m!==mk){w.m=mk;for(const u of w.d)st.push(u)}}}
const g=(c,r)=>{const z=at[r*32+c];if(!z)return null;if(!z.f)return z.v;if(z.i)return u7;if(z.v===undefined){z.v=e(z.a);if(z.v===null)z.v=0}return z.v};const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const N=v=>tn(v)?v:v===null?0:X(v)?v:tb(v)?v?1:0:(m=>m?m[2]==='%'?+m[1]/100:+m[1]:u1)(R.exec(v));const W=v=>ts(v)?v:v===null?'':X(v)?v:tb(v)?v?'TRUE':'FALSE':String(+v.toPrecision(15));const B=v=>tb(v)?v:X(v)?v:v===null?false:tn(v)?v!==0:v.toUpperCase()==='TRUE'?true:v.toUpperCase()==='FALSE'?false:u1;const rk=v=>tn(v)?0:ts(v)?1:2;const O=(a,b)=>{
if(a===null)a=tn(b)?0:ts(b)?'':false;else if(b===null)b=tn(a)?0:ts(a)?'':false;const r=rk(a)-rk(b);if(r)return r<0?-1:1;if(rk(a)===1){const q=a.toLowerCase(),y=b.toLowerCase();return(q>y)-(q<y)}
return(a>b)-(a<b)};const J=n=>n.k===2?n:n.k===1?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;const C=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};const L=(v,l,t)=>{
let f=-1;for(let k=0;k<l.length;k++){
const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(!t){if(!o)return k}
else if(t*o<=0)f=k;else break}
return f};const Z=v=>X(v)?v:Math.trunc(v);const H=(a,l)=>{
const t=W(e(a[0]));if(X(t))return t;const n=a[1]?Z(N(e(a[1]))):1;if(X(n))return n;return l?t.slice(0,n):t.slice(-n||t.length)};const G=(a,k)=>{
let n=N(e(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return u6;const d=new Date(Q+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};const Ag=(a,o)=>{const x=[];for(const n of a){const q=J(n);if(q!==null){for(const v of C(q)){if(X(v))return v;if(tn(v))x.push(v)}}else{const v=N(e(n));if(X(v))return v;x.push(v)}}let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(o===2?v<m:v>m)m=v}if(o===0)return s;if(o===1)return x.length?s/x.length:u2;return m};const VM=(a,v)=>{
const x=e(a[0]);if(X(x))return x;if(x===null)return u5;const q=J(a[1]);if(!q)return u1;if(v){const c=Z(N(e(a[2])));if(X(c))return c;const p=a[3]?B(e(a[3])):true;if(X(p))return p;if(c>q.c2-q.c1+1)return u3;const k=L(x,(q.c2=q.c1,C(q)),p?1:0);return k<0?u5:g(q.c1+c-1,q.r1+k)}
let t=1;if(a[2]){t=Z(N(e(a[2])));if(X(t))return t;t=Math.sign(t)}
const k=L(x,C(q),t);return k<0?u5:k+1};const M={
SUM:a=>Ag(a,0),
AVERAGE:a=>Ag(a,1),
MIN:a=>Ag(a,2),
MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=J(x);if(q!==null){for(const v of C(q))if(tn(v))n++}else{const v=e(x);if(tn(v))n++;else if(tb(v)||ts(v)&&!X(N(v)))n++}}return n},
IF:a=>{const c=B(e(a[0]));if(X(c))return c;if(c)return e(a[1]);return a[2]?e(a[2]):false},
VLOOKUP:a=>VM(a,1),
INDEX:a=>{
const q=J(a[0]);if(!q)return u1;let r=Z(N(e(a[1])));if(X(r))return r;let c=1;if(a[2]){c=Z(N(e(a[2])));if(X(c))return c}
else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}
if(r<1)return u1;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return u3;return g(q.c1+c-1,q.r1+r-1)},
MATCH:a=>VM(a,0),
CONCAT:a=>{let s='';for(const x of a){const q=J(x);for(const v of q!==null?C(q):[e(x)]){const t=W(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>H(a,true),
RIGHT:a=>H(a,false),
LEN:a=>{const t=W(e(a[0]));return X(t)?t:t.length},
DATE:a=>{
const p=a.map(x=>Z(N(e(x))));const bad=p.find(X);if(bad)return bad;const[y,m,d]=p;if(y<1900||y>9999)return u6;const s=Math.round((Date.UTC(y,m-1,1)+(d-1)*864e5-Q)/864e5);return s<61||s>2958465?u6:s},
YEAR:a=>G(a,0),
MONTH:a=>G(a,1),
DAY:a=>G(a,2)};function e(n){
const k=n.k;if(k===0)return n.v;if(k===1)return g(n.c,n.r);if(k===2)return u1;if(k===6)return u4;if(k===8){const v=e(n.a);if(n.o==='+')return v;const x=N(v);return X(x)?x:-x||0}
if(k===9){const x=N(e(n.a));return X(x)?x:x/100}
if(k===5)return Object.hasOwn(M,n.n)?M[n.n](n.a):u4;const o=n.o,a=e(n.a),c=e(n.b);if(o==='&'){const s=W(a);if(X(s))return s;const t=W(c);return X(t)?t:s+t}
if('+-*/^'.includes(o)){
const x=N(a);if(X(x))return x;const z=N(c);if(X(z))return z;if(o==='^'){
if(x===0&&z===0)return u6;if(x===0&&z<0)return u2;const p=x**z;return p!==p?u6:p}
return o==='/'?z===0?u2:x/z:{'+':x+z,'-':x-z,'*':x*z}[o]}
if(X(a))return a;if(X(c))return c;const d=O(a,c);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const y=v=>X(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):v===null?'0':String(v||0);return fs.map(z=>z.ref+'\t'+y(g(z.c,z.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
