# Demon's Store — Angular 18

Carrinho de compras reestruturado em **Angular 18** com **Standalone Components**, **Signals** e **Tailwind CSS**.

---

## Stack

| Tech | Versão |
|------|--------|
| Angular | 18+ |
| TypeScript | 5+ |
| Tailwind CSS | 3.x |
| Node.js | 18+ |

---

## Rodando localmente

```bash
npm install
ng serve
# Acesse: http://localhost:4200
```

---

## Build de produção

```bash
ng build --configuration production
# Output em: dist/demons-store/browser
```

---

## Deploy no Vercel

1. Suba o projeto no GitHub
2. Conecte em vercel.com
3. Configure:
   - **Framework Preset**: Angular
   - **Build Command**: `ng build --configuration production`
   - **Output Directory**: `dist/demons-store/browser`

---

## Estrutura

```
src/app/
├── components/
│   ├── header/
│   ├── product-item/
│   └── cart-summary/
├── models/
│   └── product.model.ts
├── services/
│   ├── cart.service.ts     # Signals + LocalStorage
│   └── product.service.ts  # Dados dos produtos
└── app.component.ts
```

---

## Como adicionar produtos

Edite `src/app/services/product.service.ts` e adicione um objeto no array `products`. Pronto.
