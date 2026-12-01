import{mkdirSync as M,readdirSync as B,readFileSync as C,writeFileSync as W}from'node:fs';
import{join as j}from'node:path';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,N,A,U,G]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const H=v=>v&&v.e;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
let NM,L;
const K=s=>{s=s.trim();const o=[];let m;T.lastIndex=0;while(T.lastIndex<s.length){m=T.exec(s);if(!m)throw 0;const g=m.findIndex((v,j)=>j&&v!=null);o.push(g==1?[0,+m[1]]:g==2?[0,m[2].slice(1,-1).replaceAll('""','"')]:g==3?[1,m[3].replaceAll('$','')]:g==4?[2,m[4].toUpperCase()]:[3,m[5]])}return o};
const q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Op='=<> < > <= >=|&|+-|*/|^|'.split('|');
function P(s){NM=[];const t=K(s);let i=0;const w=v=>t[i]?.[0]==3&&t[i][1]==v,y=()=>{const z=t[i++];if(!z)throw 0;if(z[0]==0)return[0,z[1]];if(z[0]==1){const p=z[1].split(':'),a=q(p[0]),b=p[1]?q(p[1]):a,c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);NM.push([c1,r1,c2,r2]);return p[1]?[2,c1,r1,c2,r2]:[1,a[0],a[1]]}if(z[0]==2){if(w('(')){i++;const g=[];while(!w(')')&&g.push(Rp(0))){if(!w(','))break;i++}if(!w(')'))throw 0;i++;return[4,z[1],g]}const b={TRUE:true,FALSE:false}[z[1]];return b===undefined?[3,z[1]]:[0,b]}if(z[1]=='('){const e=Rp(0);if(!w(')'))throw 0;i++;return e}throw 0},u=()=>w('-')||w('+')?[5,t[i++][1],u()]:y(),p=()=>{let a=u();for(;w('%');i++)a=[6,a];return a},Rp=l=>{let a=l==5?p():Rp(l+1);while(t[i]?.[0]==3&&Op[l].includes(t[i][1])){const o=t[i++][1];a=[7,o,a,Rp(l+1)]}return a},f=Rp(0);if(i<t.length)throw 0;return f}
const _=v=>v==null?0:v;
const g=(c,r)=>{const x=L[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.y)return G;return x.v===undefined?x.v=_(E(x.a)):x.v};
const n=v=>{if(typeof v=='string'){const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[2]?100:1):V}return typeof v=='number'?v:v===null?0:H(v)?v:v?1:0};
const t=v=>typeof v=='string'?v:v===null?'':H(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const o=v=>typeof v=='boolean'?v:H(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const B2=(a,b)=>a??(typeof b=='number'?0:typeof b=='string'?'':false);
const d=(a,b)=>{a=B2(a,b);b=B2(b,a);const x=k(a),y=k(b);if(x!=y)return x-y;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const r=x=>x[0]==2?x.slice(1):x[0]==1?[x[1],x[2],x[1],x[2]]:null;
const l=q=>{const o=[];for(let y=q[1];y<=q[3];y++)for(let c=q[0];c<=q[2];c++)o.push(g(c,y));return o};
const $=a=>{const o=[];for(const x of a){const q=r(x);if(q){for(const v of l(q)){if(H(v))return v;if(typeof v=='number')o.push(v)}}else{const v=n(E(x));if(H(v))return v;o.push(v)}}return o};
const p=(v,a,e)=>{let f=-1;for(let y=0;y<a.length;y++){const x=a[y];if(x==null||H(x)||k(x)!=k(v))continue;const h=d(x,v);if(e==0){if(h==0)return y}else if(e==1?h<=0:h>=0)f=y;else break}return f};
const f=x=>isFinite(x)?x:U;
const u=v=>H(v)?v:Math.trunc(v);
const h=(a,b,c)=>a.length>=b&&a.length<=c;
const I2=x=>u(n(E(x)));
const J2=(a,f)=>{const x=$(a);return H(x)?x:f(x)};
function z(a,b){if(!h(a,1,2))return V;const y=t(E(a[0]));if(H(y))return y;const m=a.length==2?I2(a[1]):1;if(H(m))return m;if(m<0)return V;return b?y.slice(0,m):y.slice(y.length-m)}
function y(a,b){if(!h(a,1,1))return V;let w=n(E(a[0]));if(H(w))return w;if((w=Math.floor(w))<61||w>2958465)return U;const dt=new Date((w-25569)*864e5);return dt['getUTC'+['FullYear','Month','Date'][b]]()+(b==1?1:0)}
const Q={
SUM:a=>J2(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>J2(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>J2(a,x=>x.length?x.reduce((s,y)=>y<s?y:s):0),
MAX:a=>J2(a,x=>x.length?x.reduce((s,y)=>y>s?y:s):0),
COUNT:a=>a.reduce((y,x)=>{const q=r(x);if(q){for(const v of l(q))y+=typeof v=='number'}else{const v=E(x);y+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!H(n(v))}return y},0),
IF:a=>h(a,2,3)?(y=>H(y)?y:y?E(a[1]):a.length==3?E(a[2]):false)(o(E(a[0]))):V,
VLOOKUP:a=>{if(!h(a,3,4))return V;const y=E(a[0]);if(H(y))return y;if(y===null)return A;const q=r(a[1]);if(!q)return V;const v=I2(a[2]);if(H(v))return v;const e=a.length==4?o(E(a[3])):true;if(H(e))return e;if(v<1)return V;if(v>q[2]-q[0]+1)return R;const k=p(y,l([q[0],q[1],q[0],q[3]]),e?1:0);if(k<0)return A;return g(q[0]+v-1,q[1]+k)},
INDEX:a=>{if(!h(a,2,3))return V;const q=r(a[0]);if(!q)return V;let y=I2(a[1]);if(H(y))return y;let v=1;if(a.length==3){v=I2(a[2]);if(H(v))return v}else if(q[1]==q[3]&&q[2]>q[0]){v=y;y=1}if(y<1||v<1)return V;if(y>q[3]-q[1]+1||v>q[2]-q[0]+1)return R;return g(q[0]+v-1,q[1]+y-1)},
MATCH:a=>{if(!h(a,2,3))return V;const y=E(a[0]);if(H(y))return y;if(y===null)return A;const q=r(a[1]);if(!q)return V;let e=1;if(a.length==3){e=I2(a[2]);if(H(e))return e;e=Math.sign(e)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=p(y,l(q),e);return k<0?A:k+1},
CONCAT:a=>{let y='';for(const x of a)for(const v of r(x)?l(r(x)):[E(x)]){const e=t(v);if(H(e))return e;y+=e}return y},
LEFT:a=>z(a,1),RIGHT:a=>z(a,0),
LEN:a=>{const y=h(a,1,1)?t(E(a[0])):V;return H(y)?y:y.length},
DATE:a=>{if(!h(a,3,3))return V;const e=a.map(I2),w=e.find(H);if(w)return w;const[y,v,m]=e;if(y<1900||y>9999)return U;const s=Date.UTC(y,v-1,m)/864e5+25569;return s>=61&&s<=2958465?s:U},
YEAR:a=>y(a,0),MONTH:a=>y(a,1),DAY:a=>y(a,2)};
function E(x){const k=x[0];if(k<4)return k==0?x[1]:k==1?g(x[1],x[2]):k==2?V:N;if(k==5){const y=n(E(x[2]));return x[1]=='+'?E(x[2]):H(y)?y:y==0?0:-y}if(k==6){const y=n(E(x[1]));return H(y)?y:y/100}if(k==4){const f=Q[x[1]];return f?f(x[2]):N}let o=x[1],a=E(x[2]),b=E(x[3]),e=0;if(o=='&'){const s=t(a),y=t(b);return H(s)?s:H(y)?y:s+y}if('=<>'.includes(o[0])){if(H(a))return a;if(H(b))return b;const y=d(a,b);return{'=':y==0,'<>':y!=0,'<':y<0,'>':y>0,'<=':y<=0,'>=':y>=0}[o]}const w=n(a);if(H(w))return w;const y=n(b);if(H(y))return y;return o=='/'?y==0?D:f(w/y):o=='^'?w==0&&y==0?U:w==0&&y<0?D:isNaN(e=w**y)?U:f(e):f({'+':w+y,'-':w-y,'*':w*y}[o])}
const m=v=>H(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
function X(text){L=[];for(const line of text.split('\n')){if(!line)continue;const[s,v]=line.split('\t'),[c,r]=q(s),x={c,r,ref:s};if(v[0]=='='){x.f=1;x.a=P(v.slice(1));x.n=NM}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:+v==v&&v!=''?+v:v;L[r*32+c]=x}
const fs=L.filter(x=>x&&x.f);
for(const f of fs){const o=[];for(const n of f.n)for(const x of fs)if(x.c>=n[0]&&x.c<=n[2]&&x.r>=n[1]&&x.r<=n[3])o.push(x);f.d=o}
for(const f of fs){const seen=new Set([f]),st=[...f.d];while(st.length){const v=st.pop();if(v===f){f.y=1;break}if(!seen.has(v)){seen.add(v);st.push(...v.d)}}}
return fs.map(x=>x.ref+'\t'+m(g(x.c,x.r))+'\n').join('')}
for(const id of B(I)){M(j(O,id),{recursive:true});W(j(O,id,'values.txt'),X(C(j(I,id,'workbook.txt'))+''))}
