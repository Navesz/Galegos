# Galegos — Cardápio Digital

Cardápio online da **Gallegos** com pedidos via WhatsApp. Sem pagamento no site — o cliente monta o carrinho e finaliza direto no WhatsApp.

## Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura

```
site-nextjs/
├── assets/                 # Artes de origem (não vão para o build)
├── public/
│   ├── logo/               # SVGs/PNGs da marca (gerados)
│   └── images/menu/        # Ícones e fotos das categorias
├── scripts/                # vectorize_logo.py — gera os SVGs da logo
└── src/
    ├── app/                # Layout, página raiz, estilos globais
    ├── components/
    │   ├── brand/          # Logo
    │   ├── cart/           # Item, adicionais, checkout
    │   ├── home/           # Grade de categorias
    │   ├── layout/         # Shell mobile, nav inferior, barra de categorias
    │   ├── menu/           # Lista e linha de produto
    │   ├── ui/             # shadcn/ui
    │   └── views/          # Telas: home, cardápio, carrinho
    ├── hooks/              # use-customer-info, use-scroll-direction
    ├── lib/                # menu, carrinho, navegação, ViaCEP, WhatsApp
    └── types/              # Tipos de menu e cliente
```

## Como editar o cardápio

Os produtos ficam em [`src/lib/menu.ts`](src/lib/menu.ts). Cada item tem:

- `id` — identificador único
- `name` — nome exibido
- `description` — descrição opcional
- `price` — preço em reais (ex: `32.90`)
- `image` — caminho da foto em `public/images/menu/`
- `category` — `sanduiches`, `picanha`, `trios`, `dogs`, `batatas`, `acai`, `bebidas` ou `opcionais`

Para trocar fotos, coloque as imagens em `public/images/menu/` e atualize o campo `image` de cada produto.

## WhatsApp

O número de destino não fica no código: defina `NEXT_PUBLIC_WHATSAPP_NUMBER`,
`NEXT_PUBLIC_WHATSAPP_DISPLAY` e `NEXT_PUBLIC_VENUE_NAME` no ambiente do deploy.
Veja [`.env.example`](.env.example).

Sem essas variáveis o checkout monta um link `wa.me` sem destinatário e o pedido
não chega a ninguém.

## Logo

SVGs da marca em `public/logo/`:

| Arquivo | Uso |
|---------|-----|
| `icon.svg` | Favicon e ícone compacto |
| `logo-vertical.svg` | Layout empilhado |
| `logo-horizontal.svg` | Header do site |

Componente React: [`src/components/brand/logo.tsx`](src/components/brand/logo.tsx) — props `variant="vertical" | "horizontal" | "icon"`.

Os SVGs são **gerados**, não editados à mão. A arte de origem é [`assets/logo-fonte.png`](assets/logo-fonte.png); para regerar os vetores:

```bash
npm run logo
```

O script ([`scripts/vectorize_logo.py`](scripts/vectorize_logo.py)) remove o fundo creme, vetoriza com `vtracer` e escreve em `public/logo/`. Dependências Python em [`scripts/requirements.txt`](scripts/requirements.txt).

### Paleta de cores

| Token | Hex |
|-------|-----|
| Cream (fundo) | `#F9F4E8` |
| Laranja (marca) | `#E4511E` |
| Marrom (texto) | `#3D2B1F` |
| Amarelo (destaque) | `#F6A01E` |

## Deploy

Recomendado: [Vercel](https://vercel.com/) — conecte o repositório GitHub e faça deploy automático.

## Licença

O código deste repositório está sob [Apache-2.0](LICENSE).

A licença cobre **apenas o código**. A marca, o logotipo e os demais ativos de
identidade visual são de terceiros e permanecem com todos os direitos
reservados -- veja [NOTICE](NOTICE) antes de reutilizar.
