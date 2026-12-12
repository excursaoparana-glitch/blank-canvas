import re,json,urllib.request,concurrent.futures
from urllib.parse import urljoin
from bs4 import BeautifulSoup
sites={"pmp":"https://paranamodapark.com.br/lojas","vest":"https://vestsul.com.br/loja/","fashion":"https://www.fashioncenter.com.br/lojas","master-ci":"https://mastercianorte.com.br/lojas/","master-br":"https://masterbrusque.com.br/todas-nossas-marcas","catarina":"https://www.catarinashopping.com.br/lojas","paranatour":"https://paranatour.com.br/"}
def get(url):
 req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0","X-Requested-With":"XMLHttpRequest"})
 with urllib.request.urlopen(req,timeout=15) as r:return BeautifulSoup(r.read(),"html.parser")
def inspect(item):
 key,url=item
 try:
  soup=get(url)
  for img in soup.select("img[src]"):
   src=urljoin(url,img["src"]);alt=img.get("alt","")
   if re.search(r"logo|logomarca",src+" "+alt,re.I):print("LOGO "+json.dumps({"mall":key,"url":src,"alt":alt},ensure_ascii=False),flush=True)
  if key=="fashion":
   detail=urljoin(url,"/lojas/ajaxWork/3")
   ss=get(detail)
   print("DETAIL_SAMPLE "+str(ss)[:2500],flush=True)
 except Exception as e:print("ERROR",key,str(e),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:list(ex.map(inspect,sites.items()))
