/* ============================================================
   ROLF · Camada de dados
   Guarda as peças no localStorage. Loja e painel partilham isto.
   ============================================================ */

const STORE_KEY = "rolf_catalog_v1";

const CATEGORIES = [
  { id: "sueter",    label: "Suéteres" },
  { id: "camisas",   label: "Camisas" },
  { id: "camisetas", label: "Camisetas" },
  { id: "calcas",    label: "Calças" },
  { id: "shortes",   label: "Shortes" },
  { id: "verao",     label: "Modelo Verão" },
  { id: "frio",      label: "Modelo Frio" },
  { id: "casual",    label: "Modelo Casual" },
  { id: "calcados",  label: "Calçados" },
];

const DEMO_ITEMS = [
  { id:"d1",  name:"Suéter Gola Alta Bege",  price:89.90,  category:"sueter",    image:"" },
  { id:"d2",  name:"Suéter Tricô Azul Real", price:109.90, category:"sueter",    image:"" },
  { id:"d3",  name:"Camisa Linho Branca",    price:79.90,  category:"camisas",   image:"" },
  { id:"d4",  name:"Camisa Linho Azul",      price:84.90,  category:"camisas",   image:"" },
  { id:"d5",  name:"T-Shirt Essencial",      price:39.90,  category:"camisetas", image:"" },
  { id:"d6",  name:"Calça Linho Areia",      price:99.90,  category:"calcas",    image:"" },
  { id:"d7",  name:"Short Linho Cru",        price:59.90,  category:"shortes",   image:"" },
  { id:"d8",  name:"Conjunto Verão Azul",    price:129.90, category:"verao",     image:"" },
  { id:"d9",  name:"Casaco Frio Lã",         price:159.90, category:"frio",      image:"" },
  { id:"d10", name:"Conjunto Casual Linho",  price:119.90, category:"casual",    image:"" },
  { id:"d11", name:"Sapatilha Couro Branco", price:149.90, category:"calcados",  image:"" },
];

const Store = {
  getAll() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return DEMO_ITEMS.slice();
      return JSON.parse(raw);
    } catch (e) {
      console.warn("Erro ao ler catálogo:", e);
      return DEMO_ITEMS.slice();
    }
  },

  saveAll(items) {
    localStorage.setItem(STORE_KEY, JSON.stringify(items));
  },

  add(item) {
    const items = this.getAll();
    item.id = "p_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
    items.unshift(item);
    this.saveAll(items);
    return item;
  },

  remove(id) {
    const items = this.getAll().filter(i => i.id !== id);
    this.saveAll(items);
  },

  formatPrice(v) {
    return Number(v).toLocaleString("pt-PT", {
      style: "currency",
      currency: "EUR",
    });
  },
};