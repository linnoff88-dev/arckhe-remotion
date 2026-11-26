ï»¿<p align="center">
  <img src="assets/remotion-banner.png" alt="Remotion by ARCKHÉ TDS" width="800">
</p>

<p align="center">
  <strong>Crie vêÂ­deos programaticamente usando React</strong>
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

## ê°Å¸ââ¹ Menu

| SeêÂ§êÂ£o | DescriêÂ§êÂ£o |
|-------|-----------|
| [O que êÂ© Remotion?](#o-que-êÂ©-remotion) | IntroduêÂ§êÂ£o ao framework |
| [InstalaêÂ§êÂ£o](#instalaêÂ§êÂ£o) | Como instalar e configurar |
| [Uso BêÂ¡sico](#uso-bêÂ¡sico) | Primeiros passos e comandos |
| [Exemplos](#exemplos) | CêÂ³digo de exemplo |
| [Pacotes](#pacotes) | Lista de pacotes disponêÂ­veis |
| [Vibe Code com IA](#vibe-code-com-ia) | Criar vêÂ­deos conversando com IA |
| [DocumentaêÂ§êÂ£o](#documentaêÂ§êÂ£o) | Links êÂºteis |

---

## O que êÂ© Remotion?

Remotion êÂ© um framework que permite criar vêÂ­deos usando **componentes React**. Em vez de editores de vêÂ­deo tradicionais, vocêÂª escreve cêÂ³digo que gera vêÂ­deos.

### Por que usar?

| BenefêÂ­cio | DescriêÂ§êÂ£o |
|-----------|-----------|
| ê°Å¸ÅÂ **Tecnologias Web** | CSS, Canvas, SVG, WebGL |
| ê°Å¸âÂ§ **ProgramêÂ¡vel** | VariêÂ¡veis, loops, APIs, algoritmos |
| ê¢â¢Â»ê¯Â¸Â **ReutilizêÂ¡vel** | Componentes compartilhêÂ¡veis |
| ê°Å¸âÂ **VersionêÂ¡vel** | Controle de versêÂ£o com Git |
| ê°Å¸Â¤â **AutomatizêÂ¡vel** | Gere milhares de vêÂ­deos |

---

## InstalaêÂ§êÂ£o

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
ê¢âÅê¢ââ¬ê¢ââ¬ src/
ê¢ââ   ê¢âÅê¢ââ¬ê¢ââ¬ Root.tsx           # Registro das composiêÂ§êÂµes
ê¢ââ   ê¢âÅê¢ââ¬ê¢ââ¬ MyComposition.tsx  # Componente do vêÂ­deo
ê¢ââ   ê¢ââê¢ââ¬ê¢ââ¬ index.ts
ê¢âÅê¢ââ¬ê¢ââ¬ public/                # Arquivos estêÂ¡ticos (imagens, êÂ¡udio)
ê¢âÅê¢ââ¬ê¢ââ¬ remotion.config.ts     # ConfiguraêÂ§êÂ£o
ê¢ââê¢ââ¬ê¢ââ¬ package.json
```

---

## Uso BêÂ¡sico

### Comandos Principais

| Comando | DescriêÂ§êÂ£o |
|---------|-----------|
| `npx remotion studio` | Abre o preview no navegador |
| `npx remotion render <id> <saida>` | Renderiza o vêÂ­deo |
| `npx remotion still <id> <saida>` | Renderiza uma imagem |
| `npx remotion compositions` | Lista composiêÂ§êÂµes |

### Exemplo: Abrir preview e renderizar

```bash
# Abrir Remotion Studio
npx remotion studio

# Renderizar vêÂ­deo MP4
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

### Componente bêÂ¡sico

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

### Registrar composiêÂ§êÂ£o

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

### AnimaêÂ§êÂ£o com fade

```tsx
import { useCurrentFrame, interpolate } from "remotion";

const FadeIn = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return <h1 style={{ opacity }}>OlêÂ¡ Mundo!</h1>;
};
```

### AnimaêÂ§êÂ£o com spring (bounce)

```tsx
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

const Bounce = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 10 } });

  return <div style={{ transform: `scale(${scale})` }}>ê°Å¸Å¡â¬</div>;
};
```

### SequêÂªncias (cenas)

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

| Conceito | DescriêÂ§êÂ£o | Exemplo |
|----------|-----------|---------|
| `useCurrentFrame()` | Frame atual (0, 1, 2...) | AnimaêÂ§êÂµes baseadas em tempo |
| `useVideoConfig()` | ConfiguraêÂ§êÂµes (fps, dimensêÂµes) | CêÂ¡lculos responsivos |
| `interpolate()` | Mapeia valores | `[0,30] ê¢â â [0,1]` para fade |
| `spring()` | AnimaêÂ§êÂ£o fêÂ­sica | Efeito bounce/elastic |
| `<Sequence>` | Define quando mostrar | Cenas, transiêÂ§êÂµes |
| `<AbsoluteFill>` | Container fullscreen | Layout base |
| `staticFile()` | Arquivos da pasta public | Imagens, êÂ¡udios |

---

## Pacotes

### Core

| Pacote | Uso |
|--------|-----|
| `remotion` | Componentes e hooks |
| `@remotion/cli` | Linha de comando |
| `@remotion/renderer` | RenderizaêÂ§êÂ£o Node.js |
| `@remotion/player` | Player para websites |
| `@remotion/studio` | Preview/desenvolvimento |

### MêÂ­dia

| Pacote | Uso |
|--------|-----|
| `@remotion/media-utils` | UtilitêÂ¡rios êÂ¡udio/vêÂ­deo |
| `@remotion/gif` | Suporte a GIF |
| `@remotion/lottie` | AnimaêÂ§êÂµes Lottie |
| `@remotion/captions` | Legendas |

### AnimaêÂ§êÂ£o

| Pacote | Uso |
|--------|-----|
| `@remotion/animation-utils` | Helpers de animaêÂ§êÂ£o |
| `@remotion/shapes` | Formas SVG |
| `@remotion/paths` | Path SVG |
| `@remotion/motion-blur` | Motion blur |

### IntegraêÂ§êÂµes

| Pacote | Uso |
|--------|-----|
| `@remotion/three` | 3D com Three.js |
| `@remotion/skia` | GrêÂ¡ficos Skia |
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
  <img src="assets/remotion-vibe-code.png" alt="Criando VêÂ­deos com Vibe Code" width="700">
</p>

**Vibe Code** êÂ© programar conversando com IA. Descreva o que quer e a IA cria o cêÂ³digo.

### Como funciona

```
ê°Å¸âÂ¤ VocêÂª: "Crie um vêÂ­deo de 5 segundos com meu logo
         aparecendo com efeito bounce"

ê°Å¸Â¤â IA:   [Cria o componente]
         [Configura a composiêÂ§êÂ£o]
         [Explica como renderizar]

ê°Å¸âÂ¤ VocêÂª: "Agora adiciona partêÂ­culas no fundo"

ê°Å¸Â¤â IA:   [Adiciona o efeito]
```

### Ferramentas compatêÂ­veis

| Ferramenta | DescriêÂ§êÂ£o |
|------------|-----------|
| **Claude Code** | CLI da Anthropic (recomendado) |
| **Cursor** | IDE com IA integrada |
| **GitHub Copilot** | ExtensêÂ£o para VS Code |
| **Windsurf** | IDE com agentes |

### Prompts êÂºteis

```bash
# Criar
"Crie um vêÂ­deo de introduêÂ§êÂ£o para YouTube com logo e texto"

# Animar
"Adicione efeito de fade in no texto"

# Estilizar
"Mude o fundo para gradiente azul e roxo"

# Renderizar
"Renderize em MP4 1080p"
```

### ê°Å¸ââ Guia Completo

**[Clique aqui para o Guia Completo de Vibe Code ê¢â â](docs/VIBE-CODE-GUIDE.md)**

O guia inclui:
- Setup passo a passo
- 20+ prompts prontos para usar
- 5 exemplos prêÂ¡ticos com cêÂ³digo
- 3 projetos completos
- Dicas avanêÂ§adas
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

## DocumentaêÂ§êÂ£o

| Recurso | Link |
|---------|------|
| ê°Å¸âÅ¡ DocumentaêÂ§êÂ£o | [remotion.dev/docs](https://www.remotion.dev/docs) |
| ê°Å¸ââ API Reference | [remotion.dev/api](https://www.remotion.dev/api) |
| ê°Å¸Å½Â¬ Exemplos | [remotion.dev/showcase](https://remotion.dev/showcase) |
| ê°Å¸âÂ¬ Discord | [remotion.dev/discord](https://remotion.dev/discord) |
| ê°Å¸ÂÂ¦ Twitter | [@remotion](https://twitter.com/remotion) |
| ê°Å¸Â¤â Guia Vibe Code | [docs/VIBE-CODE-GUIDE.md](docs/VIBE-CODE-GUIDE.md) |

---

## Contribuindo

```bash
# Clone e instale
git clone https://github.com/linnoff88-dev/remotion.git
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

## LicenêÂ§a

Remotion requer licenêÂ§a comercial para alguns usos empresariais. Veja [LICENSE.md](LICENSE.md).

---

<p align="center">
  Feito com ê¢ÂÂ¤ê¯Â¸Â pelo time <a href="https://remotion.dev">Remotion</a><br>
  Fork mantido por <a href="https://github.com/linnoff88-dev">ARCKHÉ TDS</a>
</p>

---

Projeto  - ARCKHÉe