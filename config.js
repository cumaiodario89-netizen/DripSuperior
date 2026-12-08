// ===== CONFIGURAÇÃO DA LOJA (editar aqui) =====
const SITE = {
  marca: "DS Dripp Superior",
  whatsapp: "258856988026",     // número do vendedor (258, sem + nem espaços)
  redes: {                       // se preencheres o "url", o nome passa a ser um link
    tiktok:    { texto: "ds dripp superior", url: "" },
    facebook:  { texto: "DS dripp superior", url: "" },
    instagram: { texto: "DS dripp superior", url: "" }
  },
  // fotos que correm no topo do site (ids de PRODUTOS), 3 colunas
  hero: [
    ["colete-balaclava","conjunto-chamas-laranja","casaco-longo-preto","conjunto-chamas-fogo"],
    ["conjunto-chamas-vermelho","colete-cargo-preto","casaco-longo-branco","conjunto-chamas-branco"],
    ["conjunto-verde","conjunto-branco-vermelho","conjunto-preto","conjunto-chamas-preto"]
  ]
};

// ===== PEÇAS =====
// preco: número em MT (ex: 2899). Com null, o preço não aparece.
// cat: Conjuntos, Casacos, Camisas ou Acessórios (cria os filtros sozinho)
// foto: img/<id>.webp (grande) e img/peq/<id>.webp (leve). w e h são o tamanho da foto leve.
const PRODUTOS = [
 {
  "id": "conjunto-chamas-laranja",
  "n": 1,
  "nome": "Conjunto Chamas Laranja",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em laranja, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-verde",
  "n": 2,
  "nome": "Conjunto Verde",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em verde, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "colete-cargo-preto",
  "n": 3,
  "nome": "Colete Cargo Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Colete com bolso utilitário e calças cargo largas em preto, com o símbolo DS.",
  "w": 640,
  "h": 821
 },
 {
  "id": "conjunto-chamas-preto",
  "n": 4,
  "nome": "Conjunto Chamas Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em preto, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "casaco-longo-preto",
  "n": 5,
  "nome": "Casaco Longo Preto",
  "cat": "Casacos",
  "preco": null,
  "desc": "Casaco longo preto de corte largo, com o símbolo DS ao peito.",
  "w": 580,
  "h": 1050
 },
 {
  "id": "conjunto-branco",
  "n": 6,
  "nome": "Conjunto Branco",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em branco, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "conjunto-chamas-vermelho",
  "n": 7,
  "nome": "Conjunto Chamas Vermelho",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em vermelho, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-vermelho",
  "n": 8,
  "nome": "Conjunto Vermelho",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em vermelho, com o símbolo DS.",
  "w": 640,
  "h": 968
 },
 {
  "id": "conjunto-branco-vermelho",
  "n": 9,
  "nome": "Conjunto Branco e Vermelho",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta branca e calças cargo vermelhas, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "ds-bag",
  "n": 10,
  "nome": "DS Bag",
  "cat": "Acessórios",
  "preco": 1200,
  "desc": "Saco de viagem preto com o símbolo DS.",
  "w": 640,
  "h": 404
 },
 {
  "id": "conjunto-chamas-branco",
  "n": 11,
  "nome": "Conjunto Chamas Branco",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em branco, com chamas vermelhas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "colete-balaclava",
  "n": 12,
  "nome": "Colete Cargo com Balaclava",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Colete utilitário, calças cargo largas e balaclava DS, tudo em preto.",
  "w": 640,
  "h": 785
 },
 {
  "id": "casaco-longo-branco",
  "n": 13,
  "nome": "Casaco Longo Branco",
  "cat": "Casacos",
  "preco": null,
  "desc": "Casaco longo branco de corte largo, com o símbolo DS.",
  "w": 580,
  "h": 1050
 },
 {
  "id": "conjunto-chamas-fogo",
  "n": 14,
  "nome": "Conjunto Chamas Fogo",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em preto, com chamas em tons de laranja e o símbolo DS.",
  "w": 640,
  "h": 849
 },
 {
  "id": "conjunto-verde-branco",
  "n": 15,
  "nome": "Conjunto Verde e Branco",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta verde e calças cargo brancas, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "conjunto-preto",
  "n": 16,
  "nome": "Conjunto Preto",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo pretas, com o símbolo DS.",
  "w": 640,
  "h": 976
 },
 {
  "id": "conjunto-denim-cruz",
  "n": 17,
  "nome": "Conjunto Denim Cruz",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta e calças em ganga preta desgastada, com aplicações em cruz.",
  "w": 640,
  "h": 642
 },
 {
  "id": "camisas-ds",
  "n": 18,
  "nome": "Camisas DS",
  "cat": "Camisas",
  "preco": null,
  "desc": "Camisas preta e branca com o nome DS Dripp Superior.",
  "w": 640,
  "h": 773
 }
];
