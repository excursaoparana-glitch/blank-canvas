// Initial directory from public commercial listings checked 09/12/2026.
// Entries are directory information, not a certification of a current commercial agreement.
// Missing contacts remain blank. Never infer a phone or social handle.
export type Mall = {id:string;name:string;city:string;uf:string;description:string;address:string;photos?:{url:string;caption:string}[]};
export type Brand = {id:string;name:string;mallId:string;segments:string[];unit:string;whatsapp:string;instagram:string;website:string};
export const categories=["Feminina","Masculina","Infantil","Casual","Clássica","Jeans","Plus size","Fitness","Praia","Íntima","Evangélica","Acessórios","Calçados"];
export const malls:Mall[] = [
  {
    "id": "pmp",
    "name": "Paraná Moda Park",
    "city": "Maringá",
    "uf": "PR",
    "description": "Moda atacadista com segmentos variados e atendimento a lojistas.",
    "address": "Rodovia PR-317, km 5, Distrito Industrial 2"
  },
  {
    "id": "vest",
    "name": "Vest Sul",
    "city": "Maringá",
    "uf": "PR",
    "description": "Polo de confecções com marcas de diferentes estilos e especialidades.",
    "address": "Rodovia PR-317, km 6, 5873"
  },
  {
    "id": "fashion",
    "name": "Fashion Center",
    "city": "São José do Rio Preto / Mirassol",
    "uf": "SP",
    "description": "Centro de moda atacadista com coleções femininas, masculinas e acessórios.",
    "address": "Região de São José do Rio Preto"
  },
  {
    "id": "clube",
    "name": "Clube da Moda",
    "city": "São José do Rio Preto",
    "uf": "SP",
    "description": "Centro de compras no atacado.",
    "address": "São José do Rio Preto"
  },
  {
    "id": "avenida",
    "name": "Avenida Fashion",
    "city": "Maringá",
    "uf": "PR",
    "description": "Centro de moda para lojistas.",
    "address": "Maringá"
  },
  {
    "id": "master-ci",
    "name": "Master Shopping",
    "city": "Cianorte",
    "uf": "PR",
    "description": "Polo de moda atacadista.",
    "address": "Cianorte"
  },
  {
    "id": "master-br",
    "name": "Master Shopping",
    "city": "Brusque",
    "uf": "SC",
    "description": "Polo de compras para lojistas.",
    "address": "Brusque"
  },
  {
    "id": "catarina",
    "name": "Catarina Shopping",
    "city": "Brusque",
    "uf": "SC",
    "description": "Centro de moda atacadista.",
    "address": "Brusque"
  },
  {
    "id": "rota",
    "name": "Rota da Moda",
    "city": "Mirassol",
    "uf": "SP",
    "description": "Roteiro de compras de moda.",
    "address": "Mirassol"
  }
];
export const initialBrands:Brand[] = [
  {
    "id": "cool-hit",
    "name": "Cool Hit",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "111–113",
    "whatsapp": "5544999120565",
    "instagram": "https://www.instagram.com/coolhitoficial/",
    "website": "https://linktr.ee/coolhitoficial"
  },
  {
    "id": "flor-linda",
    "name": "Flor Linda",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "172–174",
    "whatsapp": "554430132173",
    "instagram": "https://www.instagram.com/florlindaoficial/",
    "website": "https://bio.site/florlindaoficial"
  },
  {
    "id": "ramany",
    "name": "Ramany",
    "mallId": "pmp",
    "segments": [
      "Feminina",
      "Plus size",
      "Casual",
      "Clássica"
    ],
    "unit": "145–146",
    "whatsapp": "5544997509704",
    "instagram": "",
    "website": "https://linktr.ee/ramany"
  },
  {
    "id": "moca-de-pano",
    "name": "Moça de Pano",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "212",
    "whatsapp": "5544997460022",
    "instagram": "",
    "website": "https://linktr.ee/mocadepanooficial"
  },
  {
    "id": "artsy",
    "name": "Artsy",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "233–234",
    "whatsapp": "5517996708950",
    "instagram": "",
    "website": ""
  },
  {
    "id": "amora",
    "name": "Amora Cool",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "11",
    "whatsapp": "5544998245859",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bazzy",
    "name": "Bazzy",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "116–117",
    "whatsapp": "5544998659913",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bella-millano",
    "name": "Bella Millano",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "118",
    "whatsapp": "5544999476074",
    "instagram": "",
    "website": ""
  },
  {
    "id": "blitz",
    "name": "Blitz Closet",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "221–222",
    "whatsapp": "5544999656657",
    "instagram": "",
    "website": ""
  },
  {
    "id": "desnude",
    "name": "Desnude",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "64–65",
    "whatsapp": "5544998882542",
    "instagram": "",
    "website": ""
  },
  {
    "id": "magda",
    "name": "Magda Occhi",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "99–100",
    "whatsapp": "5544997319064",
    "instagram": "",
    "website": ""
  },
  {
    "id": "perfect-way",
    "name": "Perfect Way",
    "mallId": "pmp",
    "segments": [
      "Feminina"
    ],
    "unit": "90–91",
    "whatsapp": "5544999334259",
    "instagram": "",
    "website": ""
  },
  {
    "id": "fille",
    "name": "Fille",
    "mallId": "pmp",
    "segments": [
      "Feminina",
      "Jeans"
    ],
    "unit": "229",
    "whatsapp": "5544998419540",
    "instagram": "",
    "website": ""
  },
  {
    "id": "dicollani",
    "name": "Dicollani Denim",
    "mallId": "pmp",
    "segments": [
      "Jeans"
    ],
    "unit": "67 B/C/D",
    "whatsapp": "5544998610403",
    "instagram": "https://www.instagram.com/dicollanidenim/",
    "website": "https://www.grupokapiton.com.br/pages/dicollani-denim"
  },
  {
    "id": "all-jeans",
    "name": "All Jeans",
    "mallId": "pmp",
    "segments": [
      "Jeans"
    ],
    "unit": "140, 206–207",
    "whatsapp": "5544997259901",
    "instagram": "",
    "website": ""
  },
  {
    "id": "denim-zero",
    "name": "Denim Zero",
    "mallId": "pmp",
    "segments": [
      "Jeans"
    ],
    "unit": "70–71",
    "whatsapp": "5544999060074",
    "instagram": "",
    "website": ""
  },
  {
    "id": "degrant",
    "name": "Degrant",
    "mallId": "pmp",
    "segments": [
      "Jeans"
    ],
    "unit": "S01–S03",
    "whatsapp": "5544999863579",
    "instagram": "",
    "website": ""
  },
  {
    "id": "base-seth",
    "name": "Base Seth",
    "mallId": "pmp",
    "segments": [
      "Jeans",
      "Evangélica"
    ],
    "unit": "31",
    "whatsapp": "5544999050855",
    "instagram": "",
    "website": ""
  },
  {
    "id": "hapuk",
    "name": "Hapuk",
    "mallId": "pmp",
    "segments": [
      "Evangélica"
    ],
    "unit": "25–28",
    "whatsapp": "5544998514880",
    "instagram": "",
    "website": ""
  },
  {
    "id": "fascinius",
    "name": "Fascinius",
    "mallId": "pmp",
    "segments": [
      "Evangélica"
    ],
    "unit": "152–153",
    "whatsapp": "5544997714479",
    "instagram": "",
    "website": ""
  },
  {
    "id": "dona-charme",
    "name": "Dona Charme",
    "mallId": "pmp",
    "segments": [
      "Evangélica"
    ],
    "unit": "198–199",
    "whatsapp": "5544991437071",
    "instagram": "",
    "website": ""
  },
  {
    "id": "zampers",
    "name": "Zamper’s",
    "mallId": "pmp",
    "segments": [
      "Plus size",
      "Feminina",
      "Casual",
      "Clássica"
    ],
    "unit": "204–205",
    "whatsapp": "5544984511309",
    "instagram": "",
    "website": "https://zampers.com.br/"
  },
  {
    "id": "savannah",
    "name": "Savannah",
    "mallId": "pmp",
    "segments": [
      "Plus size"
    ],
    "unit": "48–49",
    "whatsapp": "5544998250035",
    "instagram": "",
    "website": ""
  },
  {
    "id": "valentina",
    "name": "Valentina Ferreira",
    "mallId": "pmp",
    "segments": [
      "Plus size"
    ],
    "unit": "240–241",
    "whatsapp": "5544991411555",
    "instagram": "",
    "website": ""
  },
  {
    "id": "kactoos",
    "name": "Kactoos",
    "mallId": "pmp",
    "segments": [
      "Masculina"
    ],
    "unit": "210–211",
    "whatsapp": "5544984383933",
    "instagram": "",
    "website": ""
  },
  {
    "id": "la-portt",
    "name": "La Portt",
    "mallId": "pmp",
    "segments": [
      "Feminina",
      "Masculina"
    ],
    "unit": "83–84 / 122–123",
    "whatsapp": "5544999258725",
    "instagram": "",
    "website": ""
  },
  {
    "id": "recco",
    "name": "Recco",
    "mallId": "pmp",
    "segments": [
      "Íntima"
    ],
    "unit": "175–176",
    "whatsapp": "5544991736556",
    "instagram": "",
    "website": ""
  },
  {
    "id": "karicia",
    "name": "Karícia",
    "mallId": "pmp",
    "segments": [
      "Íntima"
    ],
    "unit": "200–201",
    "whatsapp": "5544991543411",
    "instagram": "",
    "website": ""
  },
  {
    "id": "dk-fitness",
    "name": "DK Fitness",
    "mallId": "pmp",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "",
    "whatsapp": "5544997433845",
    "instagram": "",
    "website": ""
  },
  {
    "id": "logata",
    "name": "Logata",
    "mallId": "pmp",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "63",
    "whatsapp": "5544988284951",
    "instagram": "",
    "website": ""
  },
  {
    "id": "reccorpus",
    "name": "Reccorpus",
    "mallId": "pmp",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "185–186",
    "whatsapp": "5544999533778",
    "instagram": "https://www.instagram.com/reccorpus_oficial/",
    "website": "https://linktr.ee/reccorpus_lojas"
  },
  {
    "id": "dent",
    "name": "Dent D’Leão",
    "mallId": "pmp",
    "segments": [
      "Infantil"
    ],
    "unit": "33–34",
    "whatsapp": "5544997680181",
    "instagram": "",
    "website": ""
  },
  {
    "id": "koli",
    "name": "Koli",
    "mallId": "pmp",
    "segments": [
      "Infantil"
    ],
    "unit": "S15–S16",
    "whatsapp": "5544998037515",
    "instagram": "",
    "website": ""
  },
  {
    "id": "sul-kids",
    "name": "Sul Kids",
    "mallId": "pmp",
    "segments": [
      "Infantil"
    ],
    "unit": "94",
    "whatsapp": "5544984359821",
    "instagram": "",
    "website": ""
  },
  {
    "id": "aflorar",
    "name": "Aflorar Collection",
    "mallId": "vest",
    "segments": [],
    "unit": "242",
    "whatsapp": "5544998451513",
    "instagram": "",
    "website": ""
  },
  {
    "id": "alfredo",
    "name": "Alfredo Augusto",
    "mallId": "vest",
    "segments": [],
    "unit": "149",
    "whatsapp": "5544988372501",
    "instagram": "",
    "website": ""
  },
  {
    "id": "allcool",
    "name": "Allcool",
    "mallId": "vest",
    "segments": [],
    "unit": "115",
    "whatsapp": "5544998240064",
    "instagram": "",
    "website": ""
  },
  {
    "id": "ana-valentina",
    "name": "Ana Valentina Store",
    "mallId": "vest",
    "segments": [],
    "unit": "49",
    "whatsapp": "5544988681648",
    "instagram": "",
    "website": ""
  },
  {
    "id": "appe-vest",
    "name": "Appe",
    "mallId": "vest",
    "segments": [],
    "unit": "63/81",
    "whatsapp": "5544998592065",
    "instagram": "",
    "website": ""
  },
  {
    "id": "aylla",
    "name": "Aylla All Size",
    "mallId": "vest",
    "segments": [],
    "unit": "001/002",
    "whatsapp": "5544984075359",
    "instagram": "",
    "website": ""
  },
  {
    "id": "basico",
    "name": "Básico do Básico",
    "mallId": "vest",
    "segments": [],
    "unit": "06/07b",
    "whatsapp": "5544991374762",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bella-gi",
    "name": "Bella Gi",
    "mallId": "vest",
    "segments": [],
    "unit": "58",
    "whatsapp": "5544999755326",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bella-lu",
    "name": "Bella Lu",
    "mallId": "vest",
    "segments": [],
    "unit": "25",
    "whatsapp": "5544991666988",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bland",
    "name": "Bland Denim",
    "mallId": "vest",
    "segments": [],
    "unit": "230/231",
    "whatsapp": "5544999407003",
    "instagram": "",
    "website": ""
  },
  {
    "id": "feitoah",
    "name": "Feitoah",
    "mallId": "vest",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "cool-hit-fashion",
    "name": "Cool Hit",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/coolhitoficial/",
    "website": "https://linktr.ee/coolhitoficial"
  },
  {
    "id": "anamês",
    "name": "Anamês",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "appe-fashion",
    "name": "Appe",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Masculina",
      "Jeans"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "artsy-fashion",
    "name": "Artsy",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bagagem",
    "name": "Bagagem Obrigatória Jeanswear",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Masculina",
      "Jeans",
      "Plus size"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "bellah",
    "name": "Bellah Curves",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Plus size"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "cheiro",
    "name": "Cheiro de Fruta",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "ciranda",
    "name": "Ciranda Kids",
    "mallId": "fashion",
    "segments": [
      "Infantil"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "clo",
    "name": "Clô",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "desnude-fashion",
    "name": "Desnude",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "dicollani-fashion",
    "name": "Dicollani Denim",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Jeans",
      "Plus size"
    ],
    "unit": "91–92",
    "whatsapp": "5517996819891",
    "instagram": "https://www.instagram.com/dicollanidenim/",
    "website": "https://www.grupokapiton.com.br/pages/dicollani-denim"
  },
  {
    "id": "divas",
    "name": "Divas Voga",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Plus size"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "doce",
    "name": "Doce Atitude",
    "mallId": "fashion",
    "segments": [
      "Feminina",
      "Plus size"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "dulidu",
    "name": "Dulidu Acessórios",
    "mallId": "fashion",
    "segments": [
      "Acessórios"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "duplo",
    "name": "Duplo Sentido",
    "mallId": "fashion",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": ""
  },
  {
    "id": "moca-master",
    "name": "Moça de Pano",
    "mallId": "master-ci",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "",
    "website": "https://linktr.ee/mocadepanooficial"
  },
  {
    "id": "cool-master",
    "name": "Cool Hit",
    "mallId": "master-ci",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/coolhitoficial/",
    "website": "https://linktr.ee/coolhitoficial"
  },
  {
    "id": "cool-catarina",
    "name": "Cool Hit",
    "mallId": "catarina",
    "segments": [
      "Feminina"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/coolhitoficial/",
    "website": "https://linktr.ee/coolhitoficial"
  },
  {
    "id": "ramany-vest",
    "name": "Ramany",
    "mallId": "vest",
    "segments": [
      "Feminina",
      "Plus size",
      "Casual",
      "Clássica"
    ],
    "unit": "251/252",
    "whatsapp": "",
    "instagram": "",
    "website": "https://linktr.ee/ramany"
  },
  {
    "id": "reccorpus-vest",
    "name": "Reccorpus",
    "mallId": "vest",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "42/43",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/reccorpus_oficial/",
    "website": "https://linktr.ee/reccorpus_lojas"
  },
  {
    "id": "reccorpus-master-ci",
    "name": "Reccorpus",
    "mallId": "master-ci",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/reccorpus_oficial/",
    "website": "https://linktr.ee/reccorpus_lojas"
  },
  {
    "id": "reccorpus-master-br",
    "name": "Reccorpus",
    "mallId": "master-br",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/reccorpus_oficial/",
    "website": "https://linktr.ee/reccorpus_lojas"
  },
  {
    "id": "reccorpus-fashion",
    "name": "Reccorpus",
    "mallId": "fashion",
    "segments": [
      "Fitness",
      "Praia"
    ],
    "unit": "",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/reccorpus_oficial/",
    "website": "https://linktr.ee/reccorpus_lojas"
  },
  {
    "id": "dicollani-master-ci",
    "name": "Dicollani Denim",
    "mallId": "master-ci",
    "segments": [
      "Jeans"
    ],
    "unit": "AP 62–63",
    "whatsapp": "",
    "instagram": "https://www.instagram.com/dicollanidenim/",
    "website": "https://www.grupokapiton.com.br/pages/dicollani-denim"
  },
  {
    "id": "dicollani-master-br",
    "name": "Dicollani Denim",
    "mallId": "master-br",
    "segments": [
      "Jeans"
    ],
    "unit": "130–133",
    "whatsapp": "5519996674728",
    "instagram": "https://www.instagram.com/dicollanidenim/",
    "website": "https://www.grupokapiton.com.br/pages/dicollani-denim"
  },
  {
    "id": "fort-couro",
    "name": "Fort Couro",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "",
    "whatsapp": "5544991413254",
    "instagram": "",
    "website": ""
  },
  {
    "id": "glow",
    "name": "Glow",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "Quiosque",
    "whatsapp": "5544999516818",
    "instagram": "",
    "website": ""
  },
  {
    "id": "jaqueline",
    "name": "Jaqueline Bueno",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "74",
    "whatsapp": "5544991551336",
    "instagram": "",
    "website": ""
  },
  {
    "id": "lovet",
    "name": "Lovet",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "Quiosque 3",
    "whatsapp": "5544997149044",
    "instagram": "",
    "website": ""
  },
  {
    "id": "top-silver",
    "name": "Top Silver",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "239",
    "whatsapp": "5544998372848",
    "instagram": "",
    "website": ""
  },
  {
    "id": "wj",
    "name": "WJ Acessórios",
    "mallId": "pmp",
    "segments": [
      "Acessórios"
    ],
    "unit": "22–24",
    "whatsapp": "5547992928343",
    "instagram": "",
    "website": ""
  }
];
export function normalize(s:string){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR")}
export function filterBrands(brands:Brand[],query:string,mall:string,category:string,onlyContact:boolean){
 return brands.filter(b=>(!mall||b.mallId===mall)&&(!category||b.segments.includes(category))&&(!onlyContact||!!b.whatsapp)&&normalize([b.name,b.unit,...b.segments].join(" ")).includes(normalize(query.trim())));
}
export function whatsapp(number:string,message:string){return "https://wa.me/"+number+"?text="+encodeURIComponent(message)}
export const guideNumber="5534984081415";
export function brandMessage(b:Brand){return "Olá! Encontrei "+b.name+" no catálogo da Paraná Tour e gostaria de informações sobre compras no atacado."}
