# Demon's Store — Reestruturação para Angular 18

Um projeto de carrinho de compras completamente reestruturado. De vanilla JavaScript com código frágil para uma arquitetura sólida em Angular 18 com Standalone Components, Signals e TypeScript strict.

---

## 📋 Contexto: Por que reestruturar?

### O código original (vanilla JS)
O projeto começou como um carrinho de compras simples em HTML/CSS/JavaScript puro:
- **Dados hardcoded** — produtos em 3 arrays separados
- **Sem separação** — lógica, DOM e estado misturados
- **Frágil para escalar** — adicionar um produto exigia editar múltiplos arquivos
- **Sem persistência** — carrinho limpava ao reload
- **Paths quebrados** — imagens e assets desorganizados

### O problema real
Código que funciona não é o mesmo que código que *dura*. Esse projeto tinha potencial de portfólio, mas precisava demonstrar:
- Pensamento arquitetural
- Padrões profissionais
- Escalabilidade e manutenibilidade
- Estado management adequado

---

## 🔄 O que mudou

### Antes (Vanilla JS)
```javascript
// Dados espalhados
var nomes = ["VERDANSK T-SHIRT", "REAL DEMON T-SHIRT", "META T-SHIRT"];
var precos = [120, 130, 115];
var quantidades = [1, 1, 1];

// Lógica misturada no HTML com onclick
function adicionarProduto(index) {
  quantidades[index]++;
  atualizarCarrinho();
}

// DOM manipulation manual
document.getElementById("total").innerText = "R$ " + total.toFixed(2);
```

**Problemas:**
- Adicionar um novo produto = editar 3 arrays + 3 funções + HTML
- Nenhuma tipagem
- Estado espalhado
- Difícil de testar
- Sem reatividade automática

### Depois (Angular 18 + Signals)
```typescript
// Service com responsabilidade clara
@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>(this.loadFromStorage());
  
  // Computed values — automático
  readonly total = computed(() =>
    this._items().reduce((acc, item) => 
      acc + item.product.price * item.quantity, 0)
  );
  
  // Métodos simples e testáveis
  addItem(product: Product): void { ... }
  removeOne(productId: number): void { ... }
}
```

**Ganhos:**
- Um único lugar de verdade (single source of truth)
- Tipagem completa com TypeScript
- Reatividade automática
- Fácil de testar
- Componentes dumb/presentacionais
- LocalStorage integrado

---

## 📂 Arquitetura Nova

```
src/app/
├── models/
│   └── product.model.ts          # Interfaces (Product, CartItem)
├── services/
│   ├── cart.service.ts           # State management + LocalStorage
│   └── product.service.ts        # Dados de produtos
├── components/
│   ├── header/                   # Cabeçalho + contador de itens
│   ├── product-item/             # Card individual no carrinho
│   └── cart-summary/             # Rodapé com totais
└── app.component.ts              # Root component
```

### Responsabilidades claras

**ProductService** — Fonte única de dados
- Array de produtos
- Sem lógica de carrinho
- Reutilizável em outros componentes

**CartService** — State management
- `_items` (signal) — estado reativo
- `total` (computed) — totais calculados automaticamente
- `addItem()`, `removeOne()`, `removeProduct()`
- LocalStorage persistence

**Components** — Apresentação apenas
- Sem lógica de negócio
- Injetam services
- Reagem a signals automaticamente

---

## 🎯 Decisões técnicas

### Por que Angular?
1. **Escalabilidade** — arquitetura que cresce
2. **Tipagem** — TypeScript strict para confiabilidade
3. **State management nativo** — Signals + Computed (sem Redux)
4. **Standalone components** — mais simples que NgModules
5. **Comunidade** — padrões consolidados para código profissional

### Por que Signals?
- Estado reativo sem RxJS
- Automático — computed valores atualizam sozinhos
- Performance — change detection otimizado
- Simples — API clara e intuitiva

### Por que Tailwind?
- CSS modular sem conflitos
- Utility-first — prototipagem rápida
- Escalável — classes reutilizáveis

---

## ✨ Funcionalidades

✅ **Carrinho reativo** — UI atualiza automaticamente com Signals
✅ **Persistência** — carrinho salvo em LocalStorage
✅ **Mini catálogo** — botão para adicionar novos produtos
✅ **Cálculos automáticos** — totais via computed values
✅ **Responsivo** — mobile-first com Tailwind
✅ **Sem dependências pesadas** — apenas Angular + Tailwind

---

## 📊 Comparação: Antes vs Depois

| Aspecto | Antes (Vanilla JS) | Depois (Angular) |
|---------|-------------------|-----------------|
| **Adicionar produto** | Editar 3+ lugares | 1 arquivo |
| **Tipagem** | Nenhuma | TypeScript strict |
| **State** | Arrays globais | Service centralizado |
| **Reatividade** | Manual (DOM) | Automática (Signals) |
| **Persistência** | Não | LocalStorage |
| **Componentes** | Monolítico | Separados + reutilizáveis |
| **Testabilidade** | Difícil | Fácil |
| **Escalabilidade** | Baixa | Alta |
| **Padrões** | Ad-hoc | Profissionais |

---

## 💡 O que aprendi com esse projeto

Este refactor demonstra:

1. **Pensamento arquitetural** — organização e separação de responsabilidades
2. **State management** — como centralizar e gerenciar estado
3. **TypeScript** — interfaces, tipos, strict mode
4. **Angular moderno** — Standalone Components, Signals, Dependency Injection
5. **Reatividade** — signals e computed values
6. **Escalabilidade** — como preparar código para crescer
7. **Persistência** — salvar e recuperar dados do navegador

---

## 🎓 Próximos passos (melhorias possíveis)

- [ ] Adicionar testes unitários (Jasmine/Karma)
- [ ] Integração com backend REST
- [ ] Checkout e pagamento
- [ ] Busca e filtros avançados
- [ ] Sistema de cupons/promoções
- [ ] Histórico de pedidos
- [ ] Dashboard admin

---

## 📝 Stack final

| Tecnologia | Versão | Propósito |
|------------|--------|----------|
| Angular | 18+ | Framework |
| TypeScript | 5+ | Tipagem |
| Tailwind CSS | 3.x | Estilo |
| Node.js | 18+ | Runtime |

---

## 🔗 Links úteis

- [Angular Docs](https://angular.io)
- [Angular Signals](https://angular.io/guide/signals)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📌 Notas finais

Este projeto é um exemplo de como transformar código que "funciona" em código que "dura". A reestruturação para Angular não foi por usar a tecnologia mais nova, mas por demonstrar que você é capaz!

**Refatorar não é perder tempo. É investir em você.**
