<p align="center">
  <img src="assets/remotion-banner.png" alt="Remotion by INEMA TDS" width="800">
</p>

<p align="center">
  <strong>Crie vÃ­deos programaticamente usando React</strong>
</p>

<p align="center">
  <a href="https://remotion.dev/discord">
    <img src="https://img.shields.io/discord/809501355504959528?color=000000&label=Discord&logo=discord&logoColor=white" alt="Discord">
  </a>
  <a href="https://www.npmjs.org/package/remotion">
    <img src="https://img.shields.io/npm/v/remotion.svg?style=flat&color=black" alt="NPM Version">
  </a>
  <a href="https://npmcharts.com/compare/remotion?minimal=true">
    <img src="https://img.shields.io/npm/dm/remotion.svg?style=flat&color=black&label=Downloads" alt="NPM Downloads">
  </a>
  <a href="https://twitter.com/remotion">
    <img src="https://img.shields.io/twitter/follow/remotion?label=Twitter&color=black" alt="Twitter">
  </a>
</p>

---

## ðŸ“‹ Menu

| SeÃ§Ã£o | DescriÃ§Ã£o |
|-------|-----------|
| [O que Ã© Remotion?](#o-que-Ã©-remotion) | IntroduÃ§Ã£o ao framework |
| [InstalaÃ§Ã£o](#instalaÃ§Ã£o) | Como instalar e configurar |
| [Uso BÃ¡sico](#uso-bÃ¡sico) | Primeiros passos e comandos |
| [Exemplos](#exemplos) | CÃ³digo de exemplo |
| [Pacotes](#pacotes) | Lista de pacotes disponÃ­veis |
| [Vibe Code com IA](#vibe-code-com-ia) | Criar vÃ­deos conversando com IA |
| [DocumentaÃ§Ã£o](#documentaÃ§Ã£o) | Links Ãºteis |

---

## O que Ã© Remotion?

Remotion Ã© um framework que permite criar vÃ­deos usando **componentes React**. Em vez de editores de vÃ­deo tradicionais, vocÃª escreve cÃ³digo que gera vÃ­deos.

### Por que usar?

| BenefÃ­cio | DescriÃ§Ã£o |
|-----------|-----------|
| ðŸŒ **Tecnologias Web** | CSS, Canvas, SVG, WebGL |
| ðŸ”§ **ProgramÃ¡vel** | VariÃ¡veis, loops, APIs, algoritmos |
| â™»ï¸ **ReutilizÃ¡vel** | Componentes compartilhÃ¡veis |
| ðŸ“ **VersionÃ¡vel** | Controle de versÃ£o com Git |
| ðŸ¤– **AutomatizÃ¡vel** | Gere milhares de vÃ­deos |

---

## InstalaÃ§Ã£o

### Requisitos

- Node.js 16 ou superior
- npm, yarn, pnpm ou bun

### Criar novo projeto

```bash
npx create-video@latest
```

### Adicionar a projeto existente

```bash
npm install remotion @remotion/cli @remotion/player
```

### Estrutura do projeto

```
meu-video/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ Root.tsx           # Registro das composiÃ§Ãµes
â”‚   â”œâ”€â”€ MyComposition.tsx  # Componente do vÃ­deo
â”‚   â””â”€â”€ index.ts
â”œâ”€â”€ public/                # Arquivos estÃ¡ticos (imagens, Ã¡udio)
â”œâ”€â”€ remotion.config.ts     # ConfiguraÃ§Ã£o
â””â”€â”€ package.json
```

---

## Uso BÃ¡sico

### Comandos Principais

| Comando | DescriÃ§Ã£o |
|---------|-----------|
| `npx remotion studio` | Abre o preview no navegador |
| `npx remotion render <id> <saida>` | Renderiza o vÃ­deo |
| `npx remotion still <id> <saida>` | Renderiza uma imagem |
| `npx remotion compositions` | Lista composiÃ§Ãµes |

### Exemplo: Abrir preview e renderizar

```bash
# Abrir Remotion Studio
npx remotion studio

# Renderizar vÃ­deo MP4
npx remotion render MeuVideo saida.mp4

# Renderizar em 4K
npx remotion render MeuVideo saida.mp4 --scale=2

# Renderizar GIF
npx remotion render MeuVideo saida.gif

# Renderizar apenas alguns frames
npx remotion render MeuVideo saida.mp4 --frames=0-90
```

---

## Exemplos

### Componente bÃ¡sico

```tsx
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const MeuVideo = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      backgroundColor: "#000",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <h1 style={{ color: "white", fontSize: 80 }}>
        Frame: {frame}
      </h1>
    </AbsoluteFill>
  );
};
```

### Registrar composiÃ§Ã£o

```tsx
import { Composition } from "remotion";
import { MeuVideo } from "./MeuVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="MeuVideo"
      component={MeuVideo}
      durationInFrames={150}  // 5 segundos a 30fps
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
```

### AnimaÃ§Ã£o com fade

```tsx
import { useCurrentFrame, interpolate } from "remotion";

const FadeIn = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return <h1 style={{ opacity }}>OlÃ¡ Mundo!</h1>;
};
```

### AnimaÃ§Ã£o com spring (bounce)

```tsx
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

const Bounce = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 10 } });

  return <div style={{ transform: `scale(${scale})` }}>ðŸš€</div>;
};
```

### SequÃªncias (cenas)

```tsx
import { Sequence, AbsoluteFill } from "remotion";

const Video = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={60}>
        <Cena1 />
      </Sequence>
      <Sequence from={60} durationInFrames={60}>
        <Cena2 />
      </Sequence>
    </AbsoluteFill>
  );
};
```

---

## Conceitos Principais

| Conceito | DescriÃ§Ã£o | Exemplo |
|----------|-----------|---------|
| `useCurrentFrame()` | Frame atual (0, 1, 2...) | AnimaÃ§Ãµes baseadas em tempo |
| `useVideoConfig()` | ConfiguraÃ§Ãµes (fps, dimensÃµes) | CÃ¡lculos responsivos |
| `interpolate()` | Mapeia valores | `[0,30] â†’ [0,1]` para fade |
| `spring()` | AnimaÃ§Ã£o fÃ­sica | Efeito bounce/elastic |
| `<Sequence>` | Define quando mostrar | Cenas, transiÃ§Ãµes |
| `<AbsoluteFill>` | Container fullscreen | Layout base |
| `staticFile()` | Arquivos da pasta public | Imagens, Ã¡udios |

---

## Pacotes

### Core

| Pacote | Uso |
|--------|-----|
| `remotion` | Componentes e hooks |
| `@remotion/cli` | Linha de comando |
| `@remotion/renderer` | RenderizaÃ§Ã£o Node.js |
| `@remotion/player` | Player para websites |
| `@remotion/studio` | Preview/desenvolvimento |

### MÃ­dia

| Pacote | Uso |
|--------|-----|
| `@remotion/media-utils` | UtilitÃ¡rios Ã¡udio/vÃ­deo |
| `@remotion/gif` | Suporte a GIF |
| `@remotion/lottie` | AnimaÃ§Ãµes Lottie |
| `@remotion/captions` | Legendas |

### AnimaÃ§Ã£o

| Pacote | Uso |
|--------|-----|
| `@remotion/animation-utils` | Helpers de animaÃ§Ã£o |
| `@remotion/shapes` | Formas SVG |
| `@remotion/paths` | Path SVG |
| `@remotion/motion-blur` | Motion blur |

### IntegraÃ§Ãµes

| Pacote | Uso |
|--------|-----|
| `@remotion/three` | 3D com Three.js |
| `@remotion/skia` | GrÃ¡ficos Skia |
| `@remotion/google-fonts` | Google Fonts |
| `@remotion/tailwind` | Tailwind CSS |

### Cloud

| Pacote | Uso |
|--------|-----|
| `@remotion/lambda` | AWS Lambda |
| `@remotion/cloudrun` | Google Cloud Run |

---

## Vibe Code com IA

<p align="center">
  <img src="assets/remotion-vibe-code.png" alt="Criando VÃ­deos com Vibe Code" width="700">
</p>

**Vibe Code** Ã© programar conversando com IA. Descreva o que quer e a IA cria o cÃ³digo.

### Como funciona

```
ðŸ‘¤ VocÃª: "Crie um vÃ­deo de 5 segundos com meu logo
         aparecendo com efeito bounce"

ðŸ¤– IA:   [Cria o componente]
         [Configura a composiÃ§Ã£o]
         [Explica como renderizar]

ðŸ‘¤ VocÃª: "Agora adiciona partÃ­culas no fundo"

ðŸ¤– IA:   [Adiciona o efeito]
```

### Ferramentas compatÃ­veis

| Ferramenta | DescriÃ§Ã£o |
|------------|-----------|
| **Claude Code** | CLI da Anthropic (recomendado) |
| **Cursor** | IDE com IA integrada |
| **GitHub Copilot** | ExtensÃ£o para VS Code |
| **Windsurf** | IDE com agentes |

### Prompts Ãºteis

```bash
# Criar
"Crie um vÃ­deo de introduÃ§Ã£o para YouTube com logo e texto"

# Animar
"Adicione efeito de fade in no texto"

# Estilizar
"Mude o fundo para gradiente azul e roxo"

# Renderizar
"Renderize em MP4 1080p"
```

### ðŸ“– Guia Completo

**[Clique aqui para o Guia Completo de Vibe Code â†’](docs/VIBE-CODE-GUIDE.md)**

O guia inclui:
- Setup passo a passo
- 20+ prompts prontos para usar
- 5 exemplos prÃ¡ticos com cÃ³digo
- 3 projetos completos
- Dicas avanÃ§adas
- Troubleshooting

---

## Player (Embed em sites)

```tsx
import { Player } from "@remotion/player";
import { MeuVideo } from "./MeuVideo";

<Player
  component={MeuVideo}
  durationInFrames={150}
  fps={30}
  compositionWidth={1920}
  compositionHeight={1080}
  controls
/>
```

---

## DocumentaÃ§Ã£o

| Recurso | Link |
|---------|------|
| ðŸ“š DocumentaÃ§Ã£o | [remotion.dev/docs](https://www.remotion.dev/docs) |
| ðŸ“– API Reference | [remotion.dev/api](https://www.remotion.dev/api) |
| ðŸŽ¬ Exemplos | [remotion.dev/showcase](https://remotion.dev/showcase) |
| ðŸ’¬ Discord | [remotion.dev/discord](https://remotion.dev/discord) |
| ðŸ¦ Twitter | [@remotion](https://twitter.com/remotion) |
| ðŸ¤– Guia Vibe Code | [docs/VIBE-CODE-GUIDE.md](docs/VIBE-CODE-GUIDE.md) |

---

## Contribuindo

```bash
# Clone e instale
git clone https://github.com/inematds/remotion.git
cd remotion
bun install

# Build
bun run build

# Desenvolvimento
bun run watch

# Testes
bun run test
```

Veja [CONTRIBUTING.md](CONTRIBUTING.md) e [CLAUDE.md](CLAUDE.md) para mais detalhes.

---

## LicenÃ§a

Remotion requer licenÃ§a comercial para alguns usos empresariais. Veja [LICENSE.md](LICENSE.md).

---

<p align="center">
  Feito com â¤ï¸ pelo time <a href="https://remotion.dev">Remotion</a><br>
  Fork mantido por <a href="https://github.com/inematds">INEMA TDS</a>
</p>

---

Projeto adaptado da comunidade INEMA TDS - Marca Arckhe