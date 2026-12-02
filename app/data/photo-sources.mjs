// Referências locais: imagens conceituais geradas por IA e referências anteriores do Unsplash.
// Nenhuma representa um estabelecimento LUME real.
export const photoSources = [
  {"name":"hero","origin":"ai","width":1280,"height":960,"alt":"Sala de estética com maca, janela em arco, manta rosada e luz natural.","sha256":"20e37cc7ece7dd48a04854c6e1a849529f19248dbeadb0d243734f3cdd8bc606"},
  {name:'limpeza',imageId:'photo-1761718210089-ba3bb5ccb54f',width:960,author:'kimia kazemi',page:'https://unsplash.com/photos/RbIcMsh0NSk'},
  {"name":"hidratacao","origin":"ai","width":1000,"height":750,"alt":"Aplicação ilustrativa de uma máscara facial com pincel.","sha256":"6eb8942c2a842a74263173322a8e0ca3ac9dbcf9cb4d3fdd9e6193a6142e4f76"},
  {name:'facial',imageId:'photo-1643684391140-c5056cfd3436',width:960,author:'Dominique Rivas',page:'https://unsplash.com/photos/rWwuf8yKw4Y'},
  {"name":"massagem","origin":"ai","width":1000,"height":750,"alt":"Atendimento ilustrativo de massagem nas costas em uma maca.","sha256":"2456d1f9c752dd616833933e2f335d0c22e1db4c9b1d8b615f5207a289f9f064"},
  {name:'pes',imageId:'photo-1529982412356-901cc3a363cf',width:960,author:'Billie',page:'https://unsplash.com/photos/5OXE3KjDEfI'},
  {"name":"ritual","origin":"ai","width":1000,"height":750,"alt":"Cuidado facial ilustrativo em ambiente de bem-estar, com toalhas e produtos.","sha256":"711bb4034c7b138bb0aea7726abe0e9e36cbdf5a351f7b90d08fe79625a14c6f"},
  {"name":"espaco-1","origin":"ai","width":1000,"height":800,"alt":"Sala de atendimento conceitual com maca e decoração em tons neutros.","sha256":"d05620ad774f7b97220c0646e0fc00b411e354f9d5f33596a2f83ca07f449bb0"},
  {"name":"espaco-2","origin":"ai","width":800,"height":1000,"alt":"Toalhas, frascos ilustrativos de cosméticos e vela sobre uma bandeja.","sha256":"0236b8c2fc899a58ff81ad5bcec273690bd96115fab6a7a0aac837e3d9b7bb83"},
  {name:'espaco-3',imageId:'photo-1745327883290-1e9c6447b938',width:900,author:'Jakub Klucký',page:'https://unsplash.com/photos/oAvwAKFiU7Q'},
  {name:'espaco-4',imageId:'photo-1739981193097-5e4ff4e36608',width:900,author:'Aleksandrs Karevs',page:'https://unsplash.com/photos/FouE5vpBItg'},
  {name:'espaco-5',imageId:'photo-1775642545871-ba7503fec638',width:900,author:'Christian Agbede',page:'https://unsplash.com/photos/T7BDc761Dbs'},
];

export const isAiImage = name => photoSources.some(source => source.name === name && source.origin === 'ai');
export const heroMobile = { path: '/images/editorial/hero-mobile.webp', width: 720, height: 540, sha256: 'b8a875f6793dbdee9bd5441cad1d11abdb83cb523fd63d9e0038c71b74bd95d8' };
