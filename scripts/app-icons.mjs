import { deflateSync } from "node:zlib";
import { writeFileSync,mkdirSync } from "node:fs";
mkdirSync("public",{recursive:true});
function crc32(buf){let c=0xffffffff;for(const b of buf){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function chunk(type,data){const tag=Buffer.from(type),b=Buffer.concat([tag,data]),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(b));return Buffer.concat([len,b,crc])}
for(const n of [192,512]){
 const raw=Buffer.alloc(n*(n*3+1));const distance=(x,y,a,b,c,d)=>{const dx=c-a,dy=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a-t*dx,y-b-t*dy)};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=(x+.5)*64/n,Y=(y+.5)*64/n;const ink=Math.abs(Math.hypot(X-19,Y-19)-6)<2.5||Math.abs(Math.hypot(X-45,Y-45)-6)<2.5||distance(X,Y,25,19,38,19)<2.5||distance(X,Y,38,19,46,27)<2.5||distance(X,Y,46,27,38,35)<2.5||distance(X,Y,38,35,26,35)<2.5||distance(X,Y,26,35,21,40)<2.5||distance(X,Y,21,40,26,45)<2.5||distance(X,Y,26,45,39,45)<2.5;const i=y*(n*3+1)+1+x*3;const rgb=ink?[32,36,33]:[232,86,22];raw.set(rgb,i)}
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(n,0);ihdr.writeUInt32BE(n,4);ihdr[8]=8;ihdr[9]=2;
 writeFileSync("public/icon-"+n+".png",Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))]));
}
