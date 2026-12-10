// Voitures importées depuis le fichier cars test.csv.
const legendaryCars = [
  {
    "id": "ford-model-t-1908",
    "name": "Ford Model T",
    "category": "Ford",
    "description": "Modèle de 1908.",
    "year": "1908",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/92/1919_Ford_Model_T_Highboy_Coupe.jpg?20050711135502",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/9/92/1919_Ford_Model_T_Highboy_Coupe.jpg?20050711135502"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Ford%20Model%20T%20a%20%C3%A9t%C3%A9,de%20l%E2%80%99automobile%20dans%20le%20monde%20entier."
  },
  {
    "id": "rolls-royce-silver-ghost-1907",
    "name": "Rolls-Royce Silver Ghost",
    "category": "Rolls-Royce",
    "description": "Modèle de 1907.",
    "year": "1907",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/36/1920_Rolls-Royce_Silver_Ghost.JPG",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/3/36/1920_Rolls-Royce_Silver_Ghost.JPG",
      "https://p1.storage.canalblog.com/15/68/87434/35246429.jpg",
      "https://cdn.classic-trader.com/I/images/1920_1920_inset/vehicle_ad_standard_image_82fc2c372ee72bf51e2f6aab8498f1a4.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Rolls%2DRoyce,de%20construction%20exceptionnelle."
  },
  {
    "id": "cadillac-type-53-1916",
    "name": "Cadillac Type 53",
    "category": "Cadillac",
    "description": "Modèle de 1916.",
    "year": "1916",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/65/1916_Cadillac_Victoria.jpg?20090826145438",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/6/65/1916_Cadillac_Victoria.jpg?20090826145438"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=Cadillac%20Type%2053%20a,l%E2%80%99histoire%20de%20l%E2%80%99automobile%20am%C3%A9ricaine."
  },
  {
    "id": "bugatti-type-35-1924",
    "name": "Bugatti Type 35",
    "category": "Bugatti",
    "description": "Modèle de 1924.",
    "year": "1924",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Bugatti_Type_35.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/4/4c/Bugatti_Type_35.jpg"
    ],
    "sourceUrl": ""
  },
  {
    "id": "bentley-4-1927",
    "name": "Bentley 4",
    "category": "Bentley",
    "description": "Modèle de 1927.",
    "year": "1927",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/fe/1928_Bentley_4%C2%BD_Litre.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/f/fe/1928_Bentley_4%C2%BD_Litre.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Bentley%204,de%20voitures%20classiques."
  },
  {
    "id": "duesenberg-model-j-1928",
    "name": "Duesenberg Model J",
    "category": "Duesenberg",
    "description": "Modèle de 1928.",
    "year": "1928",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0d/1930_Duesenberg_J_Murphy_Disappearing_Top_Torpedo_Convertible_Coupe_-_fvl_%284609844035%29.jpg?20150211210338",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/0/0d/1930_Duesenberg_J_Murphy_Disappearing_Top_Torpedo_Convertible_Coupe_-_fvl_%284609844035%29.jpg?20150211210338"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Duesenberg%20Model,confortable%20%C3%A0%20conduire."
  },
  {
    "id": "mercedes-benz-ssk-1928",
    "name": "Mercedes-Benz SSK",
    "category": "Mercedes-Benz",
    "description": "Modèle de 1928.",
    "year": "1928",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/57/Sskretroav.jpg?20120627054315",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/5/57/Sskretroav.jpg?20120627054315"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Mercedes%2DBenz,de%20haute%20qualit%C3%A9."
  },
  {
    "id": "alfa-romeo-8c-1931",
    "name": "Alfa Romeo 8C",
    "category": "Alfa Romeo",
    "description": "Modèle de 1931.",
    "year": "1931",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Car_Mus%C3%A9e_Enzo_Ferrari_0059.JPG?20120829110805",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/a/a9/Car_Mus%C3%A9e_Enzo_Ferrari_0059.JPG?20120829110805"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=L%E2%80%99Alfa%20Romeo%208C,et%20tr%C3%A8s%20performante."
  },
  {
    "id": "mg-t-type-1936",
    "name": "MG T-Type",
    "category": "MG",
    "description": "Modèle de 1936.",
    "year": "1936",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/92/1939_MG_TB_-_Flickr_-_111_Emergency.jpg?20131130180017",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/9/92/1939_MG_TB_-_Flickr_-_111_Emergency.jpg?20131130180017"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20MG%20T,000%20exemplaires%20vendus."
  },
  {
    "id": "bmw-328-1936",
    "name": "BMW 328",
    "category": "BMW",
    "description": "Modèle de 1936.",
    "year": "1936",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/ae/BMW_328_%281936-40%29_%2826386825196%29.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/a/ae/BMW_328_%281936-40%29_%2826386825196%29.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20BMW%20328,de%20son%20temps."
  },
  {
    "id": "jaguar-xk-120-1948",
    "name": "Jaguar XK 120",
    "category": "Jaguar",
    "description": "Modèle de 1948.",
    "year": "1948",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5c/1950_Jaguar_XK120_34.jpg?20071105161627",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/5/5c/1950_Jaguar_XK120_34.jpg?20071105161627"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Jaguar%20XK120,de%20voitures%20classiques."
  },
  {
    "id": "porsche-356-1948",
    "name": "Porsche 356",
    "category": "Porsche",
    "description": "Modèle de 1948.",
    "year": "1948",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Porsche_356_Nr._1_Roadster_1948.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/c/cb/Porsche_356_Nr._1_Roadster_1948.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Porsche%20356,la%20Porsche%20911."
  },
  {
    "id": "citroen-ds-1955",
    "name": "Citroën DS",
    "category": "Citroën",
    "description": "Modèle de 1955.",
    "year": "1955",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Citroen_DS_%2852576606733%29.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/e/e7/Citroen_DS_%2852576606733%29.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Citro%C3%ABn%20DS,de%20l%E2%80%99automobile%20fran%C3%A7aise."
  },
  {
    "id": "chevrolet-corvette-1953",
    "name": "Chevrolet Corvette",
    "category": "Chevrolet",
    "description": "Modèle de 1953.",
    "year": "1953",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Corvette-je-1958.jpg?20050916064050",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/e/ea/Corvette-je-1958.jpg?20050916064050"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Corvette%20a,V8%20plus%20efficace."
  },
  {
    "id": "mercedes-benz-300sl-1954",
    "name": "Mercedes-Benz 300SL",
    "category": "Mercedes-Benz",
    "description": "Modèle de 1954.",
    "year": "1954",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/eb/1955_Mercedes-Benz_300SL_Gullwing_Coupe_34_right.jpg?20230101112454",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/e/eb/1955_Mercedes-Benz_300SL_Gullwing_Coupe_34_right.jpg?20230101112454"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Mercedes%20300SL,260%20km/h."
  },
  {
    "id": "volkswagen-beetle-1938",
    "name": "Volkswagen Beetle",
    "category": "Volkswagen",
    "description": "Modèle de 1938.",
    "year": "1938",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/VW_Beetle.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/VW_Beetle.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Volkswagen%20Beetle,et%20en%20Europe."
  },
  {
    "id": "aston-martin-db5-1963",
    "name": "Aston Martin DB5",
    "category": "Aston Martin",
    "description": "Modèle de 1963.",
    "year": "1963",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/53/Aston_Martin_DB5.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/5/53/Aston_Martin_DB5.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=L%E2%80%99Aston%20Martin%20DB5,embl%C3%A9matiques%20jamais%20produites."
  },
  {
    "id": "ford-mustang-1964",
    "name": "Ford Mustang",
    "category": "Ford",
    "description": "Modèle de 1964.",
    "year": "1964",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c0/1964_Ford_Mustang.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/c/c0/1964_Ford_Mustang.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Ford%20Mustang,sophistiqu%C3%A9s%20et%20puissants."
  },
  {
    "id": "lamborghini-miura-1966",
    "name": "Lamborghini Miura",
    "category": "Lamborghini",
    "description": "Modèle de 1966.",
    "year": "1966",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d2/1968_Lamborghini_Miura_P400.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/d/d2/1968_Lamborghini_Miura_P400.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Lamborghini%20Miura,embl%C3%A9matiques%20jamais%20produites."
  },
  {
    "id": "ferrari-250-gto-1962",
    "name": "Ferrari 250 GTO",
    "category": "Ferrari",
    "description": "Modèle de 1962.",
    "year": "1962",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/1a/1962_Ferrari_250_GTO_34_2.jpg?20050425173242",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/1/1a/1962_Ferrari_250_GTO_34_2.jpg?20050425173242"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Ferrari%20250%20GTO%20est,pour%20plusieurs%20millions%20de%20dollars."
  },
  {
    "id": "pontiac-gto-1964",
    "name": "Pontiac GTO",
    "category": "Pontiac",
    "description": "Modèle de 1964.",
    "year": "1964",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/46/1965_Pontiac_GTO.jpg?20060806165445",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/4/46/1965_Pontiac_GTO.jpg?20060806165445"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Pontiac%20GTO%20est,plus%20embl%C3%A9matiques%20jamais%20produites"
  },
  {
    "id": "shelby-cobra-1962",
    "name": "Shelby Cobra",
    "category": "Shelby",
    "description": "Modèle de 1962.",
    "year": "1962",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/AC_Cobra_1.jpg?20070828102218",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/b/b8/AC_Cobra_1.jpg?20070828102218"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Shelby%20Cobra,voitures%20de%20sport."
  },
  {
    "id": "chevrolet-camaro-1967",
    "name": "Chevrolet Camaro",
    "category": "Chevrolet",
    "description": "Modèle de 1967.",
    "year": "1967",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/56/1967_camaro_ss_01.jpg?20071122134613",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/5/56/1967_camaro_ss_01.jpg?20071122134613"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Chevrolet%20Camaro,g%C3%A9n%C3%A9ration%20de%20mod%C3%A8les."
  },
  {
    "id": "dodge-charger-1966",
    "name": "Dodge Charger",
    "category": "Dodge",
    "description": "Modèle de 1966.",
    "year": "1966",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/96/Dodge.383.magnum-black.front.view-sstvwf.JPG?20051022224653",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/9/96/Dodge.383.magnum-black.front.view-sstvwf.JPG?20051022224653"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Dodge%20Charger,produites%20par%20Dodge."
  },
  {
    "id": "toyota-2000gt-1967",
    "name": "Toyota 2000GT",
    "category": "Toyota",
    "description": "Modèle de 1967.",
    "year": "1967",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/TOYOTA_2000GT.jpg?20050702120034",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/9/97/TOYOTA_2000GT.jpg?20050702120034"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Toyota%202000GT,millions%20de%20dollars."
  },
  {
    "id": "porsche-911-1963",
    "name": "Porsche 911",
    "category": "Porsche",
    "description": "Modèle de 1963.",
    "year": "1963",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6e/1967_Porsche_911S.jpg?20090421143520",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/1967_Porsche_911S.jpg?20090421143520"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Porsche%20911%20est,plus%20durables%20jamais%20produites."
  },
  {
    "id": "plymouth-barracuda-1964",
    "name": "Plymouth Barracuda",
    "category": "Plymouth",
    "description": "Modèle de 1964.",
    "year": "1964",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/49/%2770_Plymouth_Barracuda_%28%2711_Auto_classique_VAQ_Mont_St-Hilaire%29.JPG?20110910225755",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/4/49/%2770_Plymouth_Barracuda_%28%2711_Auto_classique_VAQ_Mont_St-Hilaire%29.JPG?20110910225755"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Plymouth%20Barracuda,%C3%A9lev%C3%A9s%20aux%20ench%C3%A8res."
  },
  {
    "id": "amc-javelin-1967",
    "name": "AMC Javelin",
    "category": "AMC",
    "description": "Modèle de 1967.",
    "year": "1967",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/89/1968_AMC_Javelin_base_model_red-NJ.jpg?20061224003151",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/8/89/1968_AMC_Javelin_base_model_red-NJ.jpg?20061224003151"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=L%E2%80%99AMC%20Javelin%20est,de%20son%20%C3%A9poque."
  },
  {
    "id": "ford-gt40-1964",
    "name": "Ford GT40",
    "category": "Ford",
    "description": "Modèle de 1964.",
    "year": "1964",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/30/Ford_GT40_MK_I.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/3/30/Ford_GT40_MK_I.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Ford%20GT40,sport%20hautement%20convoit%C3%A9e."
  },
  {
    "id": "buick-riviera-1963",
    "name": "Buick Riviera",
    "category": "Buick",
    "description": "Modèle de 1963.",
    "year": "1963",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b9/1963_Buick_Riviera_%2831638424901%29.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/b/b9/1963_Buick_Riviera_%2831638424901%29.jpg"
    ],
    "sourceUrl": "https://www.forlaps.com/top-75-des-vieilles-voitures-les-plus-emblematiques/#:~:text=La%20Buick%20Riviera,performances%20de%20luxe."
  }
];

module.exports = legendaryCars;
