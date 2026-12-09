// QR Code Model 2, version 6-L (41×41), byte mode, mask 0.
// Fixed version supports up to 134 UTF-8 bytes; trip links use fewer than 100.
const SIZE = 41;
const DATA = 136;
function multiply(a:number,b:number):number {
  let r=0;
  while(b){if(b&1)r^=a;b>>=1;a=(a<<1)^((a&128)?0x11d:0);}
  return r;
}
function parity(data:number[],degree:number):number[] {
  let g=[1],root=1;
  for(let i=0;i<degree;i++){const next=Array(g.length+1).fill(0) as number[];g.forEach((v,j)=>{next[j]^=v;next[j+1]^=multiply(v,root)});g=next;root=multiply(root,2);}
  const r=[...data,...Array(degree).fill(0)] as number[];
  for(let i=0;i<data.length;i++){const factor=r[i];for(let j=0;j<g.length;j++)r[i+j]^=multiply(g[j],factor);}
  return r.slice(-degree);
}
export function qrMatrix(value:string):boolean[][] {
  const bytes=new TextEncoder().encode(value);
  if(bytes.length>134)throw new Error("Link muito longo para o QR Code.");
  const bits:number[]=[];
  const append=(v:number,n:number)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1)};
  append(4,4);append(bytes.length,8);bytes.forEach(b=>append(b,8));
  append(0,Math.min(4,DATA*8-bits.length));while(bits.length%8)bits.push(0);
  const code:number[]=[];for(let i=0;i<bits.length;i+=8)code.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
  for(let p=0;code.length<DATA;p++)code.push(p%2?0x11:0xec);
  const blocks=[code.slice(0,68),code.slice(68)];
  const ecc=blocks.map(b=>parity(b,18));const stream:number[]=[];
  for(let i=0;i<68;i++)for(const b of blocks)stream.push(b[i]);
  for(let i=0;i<18;i++)for(const b of ecc)stream.push(b[i]);
  const m=Array.from({length:SIZE},()=>Array<boolean|null>(SIZE).fill(null));
  for(const [y,x] of [[0,0],[0,SIZE-7],[SIZE-7,0]]){
    for(let dy=-1;dy<=7;dy++)for(let dx=-1;dx<=7;dx++){
      if(y+dy<0||y+dy>=SIZE||x+dx<0||x+dx>=SIZE)continue;
      m[y+dy][x+dx]=dy>=0&&dy<=6&&dx>=0&&dx<=6&&(dy===0||dy===6||dx===0||dx===6||(dy>=2&&dy<=4&&dx>=2&&dx<=4));
    }
  }
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)m[34+dy][34+dx]=Math.max(Math.abs(dy),Math.abs(dx))!==1;
  for(let i=8;i<SIZE-8;i++){if(m[i][6]===null)m[i][6]=i%2===0;if(m[6][i]===null)m[6][i]=i%2===0;}
  const format=0x77c4; // error correction L, mask 0, BCH
  for(let i=0;i<15;i++){
    const bit=Boolean((format>>i)&1);
    m[i<6?i:i<8?i+1:SIZE-15+i][8]=bit;
    m[8][i<8?SIZE-i-1:i===8?7:14-i]=bit;
  }
  m[SIZE-8][8]=true;
  let offset=0,up=true;
  for(let col=SIZE-1;col>0;col-=2){
    if(col===6)col--;
    for(let j=0;j<SIZE;j++){
      const y=up?SIZE-1-j:j;
      for(const x of [col,col-1])if(m[y][x]===null){
        const bit=offset<stream.length*8?((stream[offset>>3]>>(7-(offset&7)))&1):0;
        m[y][x]=Boolean(bit^((x+y)%2===0?1:0));offset++;
      }
    }
    up=!up;
  }
  return m.map(row=>row.map(Boolean));
}
export function qrSvg(value:string):string {
  const matrix=qrMatrix(value);
  const d=matrix.map((row,y)=>row.map((v,x)=>v?"M"+(x+4)+" "+(y+4)+"h1v1h-1z":"").join("")).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" width="490" height="490" shape-rendering="crispEdges"><rect width="49" height="49" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';
}
export function tripLink(id:string):string {
  return "https://paranatour.com.br/?viagem="+encodeURIComponent(id)+"#agenda";
}
