# Site do ARPG Base

Site de apresentação do [ARPG Base](https://github.com/LuizFelipe99/arpg_project), feito em Angular 22 e gerado como páginas estáticas.

## Rodar no computador

Precisa do Node.js 24.

```powershell
npm install
npm start
```

O site abre em <http://localhost:4200>.

## Publicar na Vercel

Importe este repositório na Vercel e clique em **Deploy**. O `vercel.json` já define o comando e a pasta de saída. Depois disso, cada push na `main` publica o site de novo.

## Onde mexer

| O que | Arquivo |
|---|---|
| Nome do jogo e links de download | `src/app/core/game-links.ts` |
| Usuário do Discord para apoio | `src/app/core/game-links.ts` |
| Formas de apoiar | `src/app/data/support-options.ts` |
| Novidades | `src/app/data/updates.ts` |
| Atos e chefes | `src/app/data/acts.ts` |
| Classes | `src/app/data/heroes.ts` |
| Árvores de magia | `src/app/data/skill-trees`, geradas a partir do jogo (veja abaixo) |
| Recursos do jogo | `src/app/data/features.ts` |
| O que é offline e online | `src/app/components/mode-status/mode-status.ts` |
| Prints | `public/images/screenshots`, em WebP de 800 e 1600 pixels de largura |

O nome do jogo também aparece nos títulos em `src/app/app.routes.ts` e em `src/index.html`.

Os botões baixam sempre a versão mais recente publicada nas Releases do jogo. O número da versão e o tamanho dos arquivos também vêm de lá, então não é preciso atualizar o site a cada versão.

## Atualizar as árvores de magia

As árvores, os aprimoramentos e os ícones vêm das tabelas do jogo. Quando elas mudarem, atualize o jogo e rode, na pasta do site:

```powershell
node scripts/import-skill-trees.mjs C:\Users\quero\Desktop\dev\godot\arpg
```

## Créditos

- Cenário da capa, molduras, botões, heróis e mapa do mundo: arte própria do ARPG Base.
- Prints: capturados do jogo. Parte dos monstros é adaptada do Pixel Crawler, de [Anokolisa](https://anokolisa.itch.io), e parte dos ícones de item, do pacote de [AssetSmithy](https://assetsmithy.itch.io).
- Fontes: Cinzel e Philosopher, sob a SIL Open Font License.
