import json,re,urllib.request,concurrent.futures
from bs4 import BeautifulSoup
from urllib.parse import urljoin,urlparse,parse_qs
sources=[("pmp","https://paranamodapark.com.br/lojas"),("fashion","https://www.fashioncenter.com.br/lojas"),("master-br","https://masterbrusque.com.br/todas-nossas-marcas")]
sources += [("vest","https://vestsul.com.br/loja/"+("page/%s/"%n if n>1 else "")) for n in range(1,12)]
sources += [("master-ci","https://mastercianorte.com.br/lojas/"+("page/%s/"%n if n>1 else "")) for n in range(1,10)]
def get(item):
 mall,url=item
 try:
  req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0 (compatible; directory verification)"})
  with urllib.request.urlopen(req,timeout=18) as r: soup=BeautifulSoup(r.read(),"html.parser")
  rows=[]
  if mall in ("vest","master-ci","pmp"):
   for h in soup.find_all(["h2","h3","h4"]):
    name=h.get_text(" ",strip=True)
    if mall=="master-ci" and not name.lower().startswith("loja:"):continue
    if mall=="pmp" and h.name!="h3":continue
    if mall=="vest" and (h.name!="h2" or not h.find("a") or "/loja/" not in urljoin(url,h.find("a").get("href",""))):continue
    name=re.sub(r"^Loja:\s*","",name,flags=re.I)
    if not name or len(name)>120:continue
    node=h.parent
    for i in range(5):
     if node.find("a",href=re.compile(r"wa\.me|whatsapp\.com")):break
     if node.parent is None or len(node.find_all(["h2","h3","h4"]))>3:break
     node=node.parent
    links=[urljoin(url,a.get("href","")) for a in node.find_all("a",href=True)]
    wa=next((v for v in links if "wa.me/" in v or "whatsapp.com/send" in v),"")
    phone=parse_qs(urlparse(wa).query).get("phone",[urlparse(wa).path.lstrip("/") if "wa.me/" in wa else ""])[0]
    phone=re.sub(r"\D","",phone)
    if not re.fullmatch(r"55\d{10,11}",phone):phone=""
    instagram=next((v for v in links if re.match(r"https://(www\.)?instagram\.com/[^/]+",v) and "vestsul" not in v.lower()),"")
    detail=urljoin(url,h.find("a")["href"]) if h.find("a",href=True) else url
    rows.append(dict(name=name,mall=mall,source=detail,whatsapp=phone,instagram=instagram))
  elif mall=="fashion":
   details=set()
   for a in soup.find_all("a",href=True):
    href=urljoin(url,a["href"])
    if "/lojas/ajaxWork/" in href:details.add(href)
   def detail(href):
    try:
     with urllib.request.urlopen(urllib.request.Request(href,headers={"User-Agent":"Mozilla/5.0","X-Requested-With":"XMLHttpRequest"}),timeout=12) as resp:s=BeautifulSoup(resp.read().decode("utf-8","replace"),"html.parser")
     heading=s.select_one(".cbp-l-project-title") or s.find(["h1","h2","h3","h4","h5"])
     if not heading:return None
     name=heading.get_text(" ",strip=True)
     values=s.get_text(" ",strip=True)
     phone=re.search(r"WHATSAPP:\s*([0-9() .+-]{10,20})",values,re.I)
     ph=re.sub(r"\D","",phone.group(1)) if phone else ""
     if re.fullmatch(r"\d{10,11}",ph):ph="55"+ph
     if not re.fullmatch(r"55\d{10,11}",ph):ph=""
     ig=next((urljoin(href,a["href"]) for a in s.find_all("a",href=True) if "instagram.com/" in a["href"]),"")
     if not re.match(r"https://(www\.)?instagram\.com/[^/?]+",ig):ig=""
     local=re.search(r"LOCAL:\s*(.*?)(?:TELEFONE:|WHATSAPP:|SITE:|INSTAGRAM:|$)",values,re.I)
     return dict(name=name,mall=mall,source=href,whatsapp=ph,instagram=ig,unit=local.group(1).strip() if local else "")
    except:return None
   print("FASHION_DETAILS",len(details),flush=True)
   with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:rows=[r for r in ex.map(detail,sorted(details)) if r]
  else:
   for a in soup.select("a[href]"):
    href=urljoin(url,a["href"]); name=a.get_text(" ",strip=True)
    if re.search(r"/(?:marca|marcas)/[^/?#]+",href) and 1<len(name)<100:rows.append(dict(name=name,mall=mall,source=href,whatsapp="",instagram=""))
  print("PAGE",mall,url,len(rows),flush=True)
  return rows
 except Exception as e:
  print("ERROR",mall,url,str(e),flush=True);return []
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
 for rows in ex.map(get,sources):
  for row in rows:print("DIRECTORY_ROW "+json.dumps(row,ensure_ascii=False),flush=True)
