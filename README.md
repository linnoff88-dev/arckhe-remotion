[![arckhe-remotion — ARCKHÉ AI](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-remotion/)

<p align="center">
  <img src="assets/remotion-banner.png" alt="Remotion by ARCKHÉ AI" width="800">
</p>

<p align="center">
  <strong>Crie vídeos programaticamente usando React</strong>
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

## 📋 Menu

| Seção | Descrição |
|-------|-----------|
| [O que é Remotion?](#o-que-é-remotion) | Introdução ao framework |
| [Instalação](#instalação) | Como instalar e configurar |
| [Uso Básico](#uso-básico) | Primeiros passos e comandos |
| [Exemplos](#exemplos) | Código de exemplo |
| [Pacotes](#pacotes) | Lista de pacotes disponíveis |
| [Vibe Code com IA](#vibe-code-com-ia) | Criar vídeos conversando com IA |
| [Documentação](#documentação) | Links úteis |

---

## O que é Remotion?

Remotion é um framework que permite criar vídeos usando **componentes React**. Em vez de editores de vídeo tradicionais, você escreve código que gera vídeos.

### Por que usar?

| Benefício | Descrição |
|-----------|-----------|
| 🌐 **Tecnologias Web** | CSS, Canvas, SVG, WebGL |
| 🔧 **Programável** | Variáveis, loops, APIs, algoritmos |
| ♻️ **Reutilizável** | Componentes compartilháveis |
| 📝 **Versionável** | Controle de versão com Git |
| 🤖 **Automatizável** | Gere milhares de vídeos |

---

## Instalação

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
├── src/
│   ├── Root.tsx           # Registro das composições
│   ├── MyComposition.tsx  # Componente do vídeo
│   └── index.ts
├── public/                # Arquivos estáticos (imagens, áudio)
├── remotion.config.ts     # Configuração
└── package.json
```

---

## Uso Básico

### Comandos Principais

| Comando | Descrição |
|---------|-----------|
| `npx remotion studio` | Abre o preview no navegador |
| `npx remotion render <id> <saida>` | Renderiza o vídeo |
| `npx remotion still <id> <saida>` | Renderiza uma imagem |
| `npx remotion compositions` | Lista composições |

### Exemplo: Abrir preview e renderizar

```bash
# Abrir Remotion Studio
npx remotion studio

# Renderizar vídeo MP4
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

### Componente básico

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

### Registrar composição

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

### Animação com fade

```tsx
import { useCurrentFrame, interpolate } from "remotion";

const FadeIn = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return <h1 style={{ opacity }}>Olá Mundo!</h1>;
};
```

### Animação com spring (bounce)

```tsx
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

const Bounce = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 10 } });

  return <div style={{ transform: `scale(${scale})` }}>🚀</div>;
};
```

### Sequências (cenas)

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

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| `useCurrentFrame()` | Frame atual (0, 1, 2...) | Animações baseadas em tempo |
| `useVideoConfig()` | Configurações (fps, dimensões) | Cálculos responsivos |
| `interpolate()` | Mapeia valores | `[0,30] → [0,1]` para fade |
| `spring()` | Animação física | Efeito bounce/elastic |
| `<Sequence>` | Define quando mostrar | Cenas, transições |
| `<AbsoluteFill>` | Container fullscreen | Layout base |
| `staticFile()` | Arquivos da pasta public | Imagens, áudios |

---

## Pacotes

### Core

| Pacote | Uso |
|--------|-----|
| `remotion` | Componentes e hooks |
| `@remotion/cli` | Linha de comando |
| `@remotion/renderer` | Renderização Node.js |
| `@remotion/player` | Player para websites |
| `@remotion/studio` | Preview/desenvolvimento |

### Mídia

| Pacote | Uso |
|--------|-----|
| `@remotion/media-utils` | Utilitários áudio/vídeo |
| `@remotion/gif` | Suporte a GIF |
| `@remotion/lottie` | Animações Lottie |
| `@remotion/captions` | Legendas |

### Animação

| Pacote | Uso |
|--------|-----|
| `@remotion/animation-utils` | Helpers de animação |
| `@remotion/shapes` | Formas SVG |
| `@remotion/paths` | Path SVG |
| `@remotion/motion-blur` | Motion blur |

### Integrações

| Pacote | Uso |
|--------|-----|
| `@remotion/three` | 3D com Three.js |
| `@remotion/skia` | Gráficos Skia |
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
  <img src="assets/remotion-vibe-code.png" alt="Criando Vídeos com Vibe Code" width="700">
</p>

**Vibe Code** é programar conversando com IA. Descreva o que quer e a IA cria o código.

### Como funciona

```
👤 Você: "Crie um vídeo de 5 segundos com meu logo
         aparecendo com efeito bounce"

🤖 IA:   [Cria o componente]
         [Configura a composição]
         [Explica como renderizar]

👤 Você: "Agora adiciona partículas no fundo"

🤖 IA:   [Adiciona o efeito]
```

### Ferramentas compatíveis

| Ferramenta | Descrição |
|------------|-----------|
| **Claude Code** | CLI da Anthropic (recomendado) |
| **Cursor** | IDE com IA integrada |
| **GitHub Copilot** | Extensão para VS Code |
| **Windsurf** | IDE com agentes |

### Prompts úteis

```bash
# Criar
"Crie um vídeo de introdução para YouTube com logo e texto"

# Animar
"Adicione efeito de fade in no texto"

# Estilizar
"Mude o fundo para gradiente azul e roxo"

# Renderizar
"Renderize em MP4 1080p"
```

### 📖 Guia Completo

**[Clique aqui para o Guia Completo de Vibe Code →](docs/VIBE-CODE-GUIDE.md)**

O guia inclui:
- Setup passo a passo
- 20+ prompts prontos para usar
- 5 exemplos práticos com código
- 3 projetos completos
- Dicas avançadas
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

## Documentação

| Recurso | Link |
|---------|------|
| 📚 Documentação | [remotion.dev/docs](https://www.remotion.dev/docs) |
| 📖 API Reference | [remotion.dev/api](https://www.remotion.dev/api) |
| 🎬 Exemplos | [remotion.dev/showcase](https://remotion.dev/showcase) |
| 💬 Discord | [remotion.dev/discord](https://remotion.dev/discord) |
| 🐦 Twitter | [@remotion](https://twitter.com/remotion) |
| 🤖 Guia Vibe Code | [docs/VIBE-CODE-GUIDE.md](docs/VIBE-CODE-GUIDE.md) |

---

## Contribuindo

```bash
# Clone e instale
git clone https://github.com/linnoff88-dev/arckhe-remotion.git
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

## Licença

Remotion requer licença comercial para alguns usos empresariais. Veja [LICENSE.md](LICENSE.md).

---

<p align="center">
  Feito com ❤️ pelo time <a href="https://remotion.dev">Remotion</a><br>
  Fork mantido por <a href="https://github.com/linnoff88-dev">ARCKHÉ AI</a>
</p>
