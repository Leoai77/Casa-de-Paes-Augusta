export interface MenuItem {
  code?: string;
  name: string;
  description?: string;
  price?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
  note?: string;
}

export const menuData: MenuCategory[] = [
  {
    id: 'cafeteria',
    title: 'Cafeteria',
    items: [
      { code: '3000', name: 'Expresso', description: 'Xícara 50ml', price: 'R$ 6,95' },
      { code: '3001', name: 'Expresso Duplo', description: 'Xícara 150ml', price: 'R$ 12,60' },
      { code: '3003', name: 'Média Expressa', description: 'Xícara 150ml', price: 'R$ 13,50' },
      { code: '3004', name: 'Macchiato', description: 'Xícara pequena', price: 'R$ 7,60' },
      { code: '3005', name: 'Café Coado', description: 'Copo Americano', price: 'R$ 7,35' },
      { code: '3007', name: 'Média Coada', description: 'Xícara 150ml', price: 'R$ 11,00' },
      { code: '3008', name: 'Chocolate', description: 'Xícara 50ml', price: 'R$ 7,50' },
      { code: '3012', name: 'Cappuccino', description: 'Taça', price: 'R$ 16,50' },
      { code: '3014', name: 'Cappuccino Com Nutella', description: 'Taça', price: 'R$ 24,50' },
      { code: '3017', name: 'Xícara De Leite', description: 'Xícara 150ml', price: 'R$ 6,20' },
    ]
  },
  {
    id: 'matinais',
    title: 'Matinais',
    items: [
      { code: '3045', name: 'Pão Francês Com Manteiga', description: 'Frio ou na chapa', price: 'R$ 6,50' },
      { code: '3047', name: 'Pão Francês Com Requeijão', description: 'Na chapa (Entrada)', price: 'R$ 11,00' },
      { code: '3048', name: 'Pão Francês Com 2 Ovos Mexidos', price: 'R$ 12,50' },
      { code: '554', name: 'Pão De Queijo Grande', price: 'R$ 8,50' },
      { code: '3050', name: 'Pão De Queijo Na Manteiga', description: 'Frio ou na chapa', price: 'R$ 10,80' },
      { code: '3053', name: 'Ovos mexidos', description: '2 Ovos', price: 'R$ 9,60' },
      { code: '3054', name: 'Fatia de Queijo Minas', description: 'Quente ou Frio', price: 'R$ 11,00' },
      { code: '3040', name: 'Ovomaltine', description: 'Copo 400ml', price: 'R$ 26,50' },
      { code: '3044', name: 'Vitamina Mista', description: 'Copo 400ml | Mamão, banana e maçã', price: 'R$ 27,50' },
    ]
  },
  {
    id: 'lanches',
    title: 'Sanduíches & Lanches',
    items: [
      { code: '3140', name: 'Queijo Quente', description: 'Pão francês, queijo prato e orégano', price: 'R$ 21,40' },
      { code: '3141', name: 'Misto Quente', description: 'Pão francês, presunto e queijo prato', price: 'R$ 22,50' },
      { code: '3142', name: 'Bauru', description: 'Pão francês, presunto, queijo prato, tomate e orégano', price: 'R$ 26,80' },
      { code: '3143', name: 'Americano', description: 'Pão francês, presunto, queijo prato, tomate, alface e ovo', price: 'R$ 29,50' },
      { code: '3147', name: 'Churrasco De Filé-Mignon', description: 'Pão francês, queijo, vinagrete e filé-mignon', price: 'R$ 49,50' },
      { code: '3151', name: 'Filé De Frango', description: 'Pão francês, queijo, vinagrete e filé de frango', price: 'R$ 26,50' },
      { code: '3171', name: 'X-Burguer', description: 'Pão, queijo prato e hambúrguer', price: 'R$ 30,90' },
      { code: '3172', name: 'X-Salada', description: 'Pão, hambúrguer, maionese, queijo prato, alface e tomate', price: 'R$ 37,50' },
      { code: '3174', name: 'X-Tudo', description: 'Pão, hambúrguer, queijo, ovos, bacon, presunto, maionese, salada', price: 'R$ 55,70' },
    ]
  },
  {
    id: 'tapiocas',
    title: 'Tapiocas & Crepiocas',
    items: [
      { code: '3071', name: 'Tapioca Na Manteiga', price: 'R$ 14,90' },
      { code: '3070', name: 'Tapioca Frango com Catupiry', price: 'R$ 23,50' },
      { code: '3074', name: 'Tapioca Peito De Peru Com Queijo Minas', price: 'R$ 26,95' },
      { code: '3077', name: 'Tapioca Nutella Com Morango', price: 'R$ 33,60' },
      { code: '3773', name: 'Crepioca Frango com Catupiry', price: 'R$ 25,35' },
    ]
  },
  {
    id: 'refeicoes',
    title: 'À La Carte',
    note: 'Servidos das 11h às 21h30. Tempo de preparo aprox. 25 min.',
    items: [
      { code: '3236', name: 'Contrafilé Com Ovo', description: 'Arroz, feijão, fritas e salada simples', price: 'R$ 46,00' },
      { code: '3240', name: 'Filé De Frango', description: 'Grelhado, arroz, feijão, fritas e salada simples', price: 'R$ 32,50' },
      { code: '3244', name: 'Parmegiana De Mignon', description: 'Empanado, molho, mussarela, arroz e fritas', price: 'R$ 72,25' },
      { code: '3245', name: 'Parmegiana De Frango', description: 'Empanado, molho, mussarela, arroz e fritas', price: 'R$ 44,50' },
      { code: '3243', name: 'Picadinho Da Augusta', description: 'Carne em cubinhos, legumes, molho, arroz, feijão e salada', price: 'R$ 28,60' },
      { code: '3237', name: 'Feijuca Da Augusta', description: 'Quarta e Sábado. Completa.', price: 'R$ 76,90' },
      { code: '3230', name: 'Salada Caesar', description: 'Frango, alface, croutons, parmesão e molho', price: 'R$ 39,00' },
    ]
  },
  {
    id: 'pizzas',
    title: 'Pizzas & Esfihas',
    note: 'De Terça à Domingo a partir das 16h',
    items: [
      { code: '3267', name: 'Pizza Mussarela', description: 'Mussarela, Tomate Fatiado, Orégano', price: 'R$ 61,00' },
      { code: '3261', name: 'Pizza Calabresa', description: 'Calabresa Fatiada, Cebola E Orégano', price: 'R$ 60,00' },
      { code: '3271', name: 'Pizza Portuguesa', description: 'Presunto, Ovos, Ervilha, Cebola', price: 'R$ 65,00' },
      { code: '3255', name: 'Pizza Frango Com Catupiry', price: 'R$ 63,00' },
      { code: '3285', name: 'Esfiha Carne', price: 'R$ 9,00' },
      { code: '3286', name: 'Esfiha Mussarela', price: 'R$ 9,00' },
      { code: '3287', name: 'Esfiha Queijo Branco', price: 'R$ 9,00' },
    ]
  },
  {
    id: 'sucos',
    title: 'Sucos & Bebidas',
    items: [
      { code: '3085', name: 'Suco de Abacaxi', description: 'Copo 400ml', price: 'R$ 18,90' },
      { code: '3091', name: 'Suco de Laranja', description: 'Copo 400ml', price: 'R$ 16,90' },
      { code: '3093', name: 'Limonada Suíça', description: 'Copo 400ml', price: 'R$ 26,00' },
      { code: '3113', name: 'Suco Detox', description: 'Abacaxi, gengibre e couve', price: 'R$ 22,00' },
      { code: '3120', name: 'Açaí e Seus Parceiros', description: 'Leite cond., leite em pó, granola, mel, morango, banana', price: 'R$ 25,00' },
      { code: '3127', name: 'Milkshake', description: 'Morango, chocolate, ovomaltine ou creme', price: 'R$ 25,00' },
    ]
  }
];
