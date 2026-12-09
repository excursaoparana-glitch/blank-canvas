import { describe,expect,it,afterEach,vi } from "vitest";
import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { purchaseTotals,purchaseCsv,readPlan,validLine,purchaseText,type PurchaseLine } from "../lib/purchase-plan";
import { PurchaseToolkit } from "../components/purchase-toolkit";
const line:PurchaseLine={id:"one",name:"Jeans",quantity:3,unitPrice:39.99,category:"Jeans"};
afterEach(()=>{cleanup();localStorage.clear();vi.restoreAllMocks()});
describe("Purchase calculator",()=>{
 it("calculates money in integer cents and gross margin on selling price",()=>{expect(purchaseTotals([line],200,20,30)).toMatchObject({merchandise:119.97,cost:139.97,remaining:60.03,units:3,revenue:199.96,profit:59.99})});
 it("handles an empty plan, extra expenses and budget overruns",()=>{expect(purchaseTotals([],0,12,0)).toMatchObject({average:0,remaining:-12,cost:12,revenue:12})});
 it("rejects invalid quantities, prices and unknown categories",()=>{expect(validLine({...line,quantity:1.5})).toBe(false);expect(validLine({...line,unitPrice:-1})).toBe(false);expect(validLine({...line,category:"?"})).toBe(false);expect(validLine(line)).toBe(true)});
 it("recovers from malformed or malicious saved data",()=>{expect(readPlan("{invalid").lines).toEqual([]);expect(readPlan(JSON.stringify({lines:[line,{...line,quantity:-1}],budget:-10,margin:120}))).toMatchObject({lines:[line],budget:0,margin:30})});
 it("escapes CSV cells and formula injection",()=>{const csv=purchaseCsv([{...line,name:'=HYPERLINK("x")'}]);expect(csv).toContain("'=HYPERLINK");expect(csv).toContain('""x""');expect(csv.charCodeAt(0)).toBe(0xfeff)});
 it("creates a useful order summary",()=>{expect(purchaseText([line],200,20,30)).toContain("Jeans | Jeans | 3 un.");expect(purchaseText([line],200,20,30)).toContain("139,97")});
});
describe("Purchase toolkit interaction",()=>{
 it("adds, edits, removes and persists an item",()=>{
  render(<PurchaseToolkit/>);
  fireEvent.change(screen.getByLabelText("Produto ou marca"),{target:{value:"Calça"}});
  fireEvent.change(screen.getByLabelText("Preço unitário (R$)"),{target:{value:"40"}});
  fireEvent.change(screen.getByLabelText("Quantidade"),{target:{value:"2"}});
  fireEvent.click(screen.getByRole("button",{name:"Adicionar item"}));
  expect(screen.getByText("Calça",{exact:true})).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("paranatur-purchase-plan-v1")!).lines[0].quantity).toBe(2);
  fireEvent.click(screen.getByRole("button",{name:"Editar Calça"}));
  fireEvent.change(screen.getByLabelText("Quantidade"),{target:{value:"3"}});
  fireEvent.click(screen.getByRole("button",{name:"Salvar alteração"}));
  expect(JSON.parse(localStorage.getItem("paranatur-purchase-plan-v1")!).lines[0].quantity).toBe(3);
  fireEvent.click(screen.getByRole("button",{name:"Remover Calça"}));
  expect(screen.queryByText("Calça",{exact:true})).not.toBeInTheDocument();
 });
 it("saves checklist progress and can restart it",()=>{
  render(<PurchaseToolkit/>);fireEvent.click(screen.getByLabelText("Definir o orçamento de compras"));
  expect(screen.getByRole("progressbar")).toHaveAttribute("value","1");
  fireEvent.click(screen.getByRole("button",{name:"Reiniciar checklist"}));expect(screen.getByRole("progressbar")).toHaveAttribute("value","0");
 });
});
