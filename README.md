# amazontestfront

Front em React + Tailwind (Vite) com backend .NET em [amazon-backend/amazontest](amazon-backend/amazontest).

## Rodar

1. Instalar dependências:

```bash
npm install
```

2. Ambiente de desenvolvimento:

```bash
npm run dev
```

### Backend (.NET)

Por enquanto o front está em **modo estático** (sem chamadas para a API) usando o JSON local em `src/data/products.json`.

## Build

```bash
npm run build
npm run preview
```

### Publicar tudo junto (front + API)

O publish do .NET dispara o build do Vite e copia o `dist/` para `wwwroot` automaticamente.

```bash
dotnet publish ./amazon-backend/amazontest/amazontest.csproj -c Release
```

## Produtos (modo estático)

Edite o arquivo [src/data/products.json](src/data/products.json) e troque `affiliateUrl`, imagens e textos.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
