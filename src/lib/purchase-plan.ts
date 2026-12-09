export type PurchaseLine={id:string;name:string;quantity:number;unitPrice:number;category:string};
export const purchaseCategories=["Feminina","Masculina","Infantil","Jeans","Fitness","Plus size","Acessórios","Outros"];
export const money=(value:number)=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(value);
export function toCents(value:number){return Math.round(value*100)}
export function purchaseTotals(lines:PurchaseLine[],budget:number,expenses:number,margin:number){
 const merchandise=lines.reduce((sum,line)=>sum+toCents(line.unitPrice)*line.quantity,0);
 const fees=toCents(expenses);
 const cost=merchandise+fees;
 const units=lines.reduce((sum,line)=>sum+line.quantity,0);
 const revenue=margin<100?Math.ceil(cost/(1-margin/100)):null;
 return {merchandise:merchandise/100,expenses:fees/100,cost:cost/100,remaining:(toCents(budget)-cost)/100,units,average:units?cost/100/units:0,revenue:revenue===null?null:revenue/100,profit:revenue===null?null:(revenue-cost)/100};
}
export function validLine(line:unknown):line is PurchaseLine{
 if(!line||typeof line!=="object")return false;
 const l=line as PurchaseLine;
 return typeof l.id==="string"&&l.id.length>0&&l.id.length<=100&&typeof l.name==="string"&&l.name.trim().length>0&&l.name.length<=120&&Number.isInteger(l.quantity)&&l.quantity>=1&&l.quantity<=100000&&Number.isFinite(l.unitPrice)&&l.unitPrice>=0&&l.unitPrice<=1000000&&purchaseCategories.includes(l.category);
}
export function readPlan(raw:string|null){
 try{const p=JSON.parse(raw||"{}");return {lines:Array.isArray(p.lines)?p.lines.filter(validLine).slice(0,100):[],budget:typeof p.budget==="number"&&Number.isFinite(p.budget)&&p.budget>=0&&p.budget<=100000000?p.budget:0,expenses:typeof p.expenses==="number"&&Number.isFinite(p.expenses)&&p.expenses>=0&&p.expenses<=100000000?p.expenses:0,margin:typeof p.margin==="number"&&Number.isFinite(p.margin)&&p.margin>=0&&p.margin<=95?p.margin:30}}catch{return {lines:[] as PurchaseLine[],budget:0,expenses:0,margin:30}}
}
export function purchaseText(lines:PurchaseLine[],budget:number,expenses:number,margin:number){
 const t=purchaseTotals(lines,budget,expenses,margin);
 return ["Planejamento de compras — Paraná Tour",...lines.map(l=>l.name+" | "+l.category+" | "+l.quantity+" un. × "+money(l.unitPrice)+" = "+money(toCents(l.unitPrice)*l.quantity/100)),"Mercadorias: "+money(t.merchandise),"Despesas previstas: "+money(t.expenses),"Custo previsto: "+money(t.cost),"Orçamento: "+money(budget),"Saldo: "+money(t.remaining)].join("\n");
}
function csvCell(value:string|number){let s=String(value);if(typeof value==="string"&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
export function purchaseCsv(lines:PurchaseLine[]){return "\uFEFF"+[["Item","Segmento","Quantidade","Custo unitário (R$)","Subtotal (R$)"],...lines.map(l=>[l.name,l.category,l.quantity,l.unitPrice.toFixed(2).replace(".",","),(toCents(l.unitPrice)*l.quantity/100).toFixed(2).replace(".",",")])].map(row=>row.map(csvCell).join(";")).join("\r\n")}
