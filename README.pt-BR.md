# Remotion

<p align="center">
  <img src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif" alt="Remotion Logo" />
</p>

**Remotion** é um framework para criar vídeos programaticamente usando React. Transforme código em vídeos de alta qualidade.

[![NPM Version](https://img.shields.io/npm/v/remotion.svg?style=flat&color=black)](https://www.npmjs.org/package/remotion)
[![NPM Downloads](https://img.shields.io/npm/dm/remotion.svg?style=flat&color=black&label=Downloads)](https://npmcharts.com/compare/remotion?minimal=true)

---

## O que é o Remotion?

Remotion permite criar vídeos usando **React**, **CSS**, **Canvas**, **SVG**, **WebGL** e qualquer tecnologia web. Em vez de usar editores de vídeo tradicionais, você escreve código que gera vídeos.

### Por que usar Remotion?

- **Reutilizaçêo**: Componentes React podem ser reutilizados em diferentes vídeos
- **Programático**: Use variáveis, loops, APIs e lógica para criar vídeos dinâmicos
- **Versionamento**: Seu vídeo é código, pode ser versionado com Git
- **Automaçêo**: Gere milhares de vídeos personalizados automaticamente
- **Tecnologias Web**: Use CSS, animações, fontes, SVG, Canvas, Three.js, etc.

---

## Instalaçêo

### Requisitos

- Node.js 16 ou superior
- npm, yarn, pnpm ou bun

### Criar um novo projeto

```bash
# Usando npm
npx create-video@latest

# Usando yarn
yarn create video

# Usando pnpm
pnpm create video

# Usando bun
bun create video
```

O assistente vai perguntar:
1. Nome do projeto
2. Template desejado (blank, hello-world, etc.)

### Instalar em projeto existente

```bash
npm install remotion @arckhe-remotion/cli @arckhe-remotion/player
```

---

## Primeiros Passos

### Estrutura de um projeto Remotion

```
meu-video/
├── src/
│   ├── Root.tsx          # Registro das composições
│   ├── Composition.tsx   # Seu componente de vídeo
│   └── index.ts
├── remotion.config.ts    # Configuraçêo do Remotion
└── package.json
```

### Seu primeiro vídeo

#### 1. Crie o componente do vídeo

```tsx
// src/MeuVideo.tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export const MeuVideo = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const segundos = Math.floor(frame / fps);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f0f",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: 120,
          fontFamily: "Arial",
        }}
      >
        {segundos}s
      </h1>
    </AbsoluteFill>
  );
};
```

#### 2. Registre a composiçêo

```tsx
// src/Root.tsx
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

#### 3. Visualize e renderize

```bash
# Abrir o Remotion Studio (preview)
npx remotion studio

# Renderizar o vídeo
npx remotion render MeuVideo video.mp4
```

---

## Conceitos Fundamentais

### Frames e Tempo

No Remotion, o tempo é medido em **frames**. A 30 FPS:
- Frame 0 = 0 segundos
- Frame 30 = 1 segundo
- Frame 60 = 2 segundos

```tsx
import { useCurrentFrame, useVideoConfig } from "remotion";

const MeuComponente = () => {
  const frame = useCurrentFrame();           // Frame atual: 0, 1, 2, ...
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const segundos = frame / fps;              // Converter para segundos
  const progresso = frame / durationInFrames; // 0 a 1

  return <div>Frame: {frame}</div>;
};
```

### Interpolaçêo

Use `interpolate()` para animar valores baseado no frame:

```tsx
import { useCurrentFrame, interpolate } from "remotion";

const AnimacaoOpacidade = () => {
  const frame = useCurrentFrame();

  // Opacidade vai de 0 a 1 entre os frames 0 e 30
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  // Posiçêo X vai de -100 a 0 entre os frames 0 e 60
  const translateX = interpolate(frame, [0, 60], [-100, 0]);

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
      }}
    >
      Olá Mundo!
    </div>
  );
};
```

#### Opções de interpolaçêo

```tsx
import { interpolate, Easing } from "remotion";

const valor = interpolate(
  frame,
  [0, 100],      // frames de entrada
  [0, 500],      // valores de saída
  {
    // Limitar valores fora do range
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",

    // Easing (curva de animaçêo)
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  }
);
```

### Spring (Animações físicas)

Para animações mais naturais com física de mola:

```tsx
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

const AnimacaoSpring = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 10,      // Amortecimento
      stiffness: 100,   // Rigidez
      mass: 1,          // Massa
    },
  });

  return (
    <div style={{ transform: `scale(${scale})` }}>
      Bounce!
    </div>
  );
};
```

### Sequences (Sequências)

Use `<Sequence>` para mostrar componentes em momentos específicos:

```tsx
import { Sequence, AbsoluteFill } from "remotion";

const VideoComSequencias = () => {
  return (
    <AbsoluteFill>
      {/* Aparece do frame 0 ao 60 */}
      <Sequence from={0} durationInFrames={60}>
        <Titulo text="Parte 1" />
      </Sequence>

      {/* Aparece do frame 60 ao 120 */}
      <Sequence from={60} durationInFrames={60}>
        <Titulo text="Parte 2" />
      </Sequence>

      {/* Aparece a partir do frame 120 */}
      <Sequence from={120}>
        <Titulo text="Parte 3" />
      </Sequence>
    </AbsoluteFill>
  );
};
```

---

## Exemplos Práticos

### Exemplo 1: Texto animado com fade-in

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const TextoFadeIn = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, 30], [50, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "#eaf6ff",
          fontSize: 80,
          fontWeight: "bold",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        Bem-vindo ao Remotion!
      </h1>
    </AbsoluteFill>
  );
};
```

### Exemplo 2: Contador animado

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Contador = () => {
  const frame = useCurrentFrame();

  // Conta de 0 a 100 ao longo de 90 frames (3 segundos)
  const numero = Math.floor(
    interpolate(frame, [0, 90], [0, 100], {
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a192f",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          color: "#64ffda",
          fontSize: 200,
          fontFamily: "monospace",
          fontWeight: "bold",
        }}
      >
        {numero}%
      </div>
    </AbsoluteFill>
  );
};
```

### Exemplo 3: Barra de progresso

```tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const BarraProgresso = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progresso = interpolate(
    frame,
    [0, durationInFrames - 30],
    [0, 100],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1e1e1e",
        justifyContent: "center",
        alignItems: "center",
        padding: 100,
      }}
    >
      <div
        style={{
          width: "100%",
          height: 40,
          backgroundColor: "#333",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            height: "100%",
            backgroundColor: "#00d4ff",
            borderRadius: 20,
          }}
        />
      </div>
      <p style={{ color: "white", fontSize: 40, marginTop: 30 }}>
        {Math.round(progresso)}%
      </p>
    </AbsoluteFill>
  );
};
```

### Exemplo 4: Círculo pulsante com Spring

```tsx
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

export const CirculoPulsante = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame % 60, // Repete a cada 60 frames
    fps,
    config: {
      damping: 5,
      stiffness: 200,
    },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0d1117",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 200,
          height: 200,
          borderRadius: "50%",
          backgroundColor: "#ff6b6b",
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};
```

### Exemplo 5: Slideshow de imagens

```tsx
import { AbsoluteFill, Sequence, Img, staticFile } from "remotion";

const imagens = [
  staticFile("slide1.jpg"),
  staticFile("slide2.jpg"),
  staticFile("slide3.jpg"),
];

export const Slideshow = () => {
  const duracaoPorSlide = 90; // 3 segundos por slide

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {imagens.map((src, index) => (
        <Sequence
          key={index}
          from={index * duracaoPorSlide}
          durationInFrames={duracaoPorSlide}
        >
          <SlideComFade src={src} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const SlideComFade = ({ src }: { src: string }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 15, 75, 90],
    [0, 1, 1, 0]
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};
```

### Exemplo 6: Texto digitando (Typewriter)

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Typewriter = ({ texto = "Olá, eu sou o Remotion!" }) => {
  const frame = useCurrentFrame();

  const caracteresVisiveis = Math.floor(
    interpolate(frame, [0, texto.length * 3], [0, texto.length], {
      extrapolateRight: "clamp",
    })
  );

  const textoVisivel = texto.slice(0, caracteresVisiveis);
  const cursorOpacity = frame % 30 < 15 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1e1e1e",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <p
        style={{
          color: "#00ff00",
          fontSize: 60,
          fontFamily: "monospace",
        }}
      >
        {textoVisivel}
        <span style={{ opacity: cursorOpacity }}>|</span>
      </p>
    </AbsoluteFill>
  );
};
```

### Exemplo 7: Logo girando em 3D

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from "remotion";

export const LogoGirando = () => {
  const frame = useCurrentFrame();

  const rotacao = interpolate(frame, [0, 120], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
        perspective: 1000,
      }}
    >
      <Img
        src={staticFile("logo.png")}
        style={{
          width: 300,
          height: 300,
          transform: `rotateY(${rotacao}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};
```

### Exemplo 8: Gráfico de barras animado

```tsx
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

const dados = [
  { label: "Jan", valor: 65 },
  { label: "Fev", valor: 85 },
  { label: "Mar", valor: 45 },
  { label: "Abr", valor: 95 },
  { label: "Mai", valor: 70 },
];

export const GraficoBarras = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: 100,
        gap: 40,
        flexDirection: "row",
      }}
    >
      {dados.map((item, index) => {
        const delay = index * 10;
        const altura = spring({
          frame: frame - delay,
          fps,
          config: { damping: 12 },
        });

        return (
          <div
            key={item.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 80,
                height: item.valor * 5 * altura,
                backgroundColor: "#4361ee",
                borderRadius: 10,
              }}
            />
            <span style={{ color: "white", fontSize: 24 }}>
              {item.label}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
```

### Exemplo 9: Partículas flutuantes

```tsx
import { AbsoluteFill, useCurrentFrame, random } from "remotion";

const NUM_PARTICULAS = 50;

export const Particulas = () => {
  const frame = useCurrentFrame();

  const particulas = new Array(NUM_PARTICULAS).fill(0).map((_, i) => {
    const x = random(`x-${i}`) * 100;
    const velocidade = 0.5 + random(`vel-${i}`) * 1.5;
    const tamanho = 5 + random(`tam-${i}`) * 15;
    const y = (random(`y-${i}`) * 100 + frame * velocidade) % 120 - 10;
    const opacidade = 0.3 + random(`op-${i}`) * 0.7;

    return { x, y, tamanho, opacidade };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f0f23" }}>
      {particulas.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.tamanho,
            height: p.tamanho,
            borderRadius: "50%",
            backgroundColor: `rgba(255, 255, 255, ${p.opacidade})`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
```

### Exemplo 10: Vídeo com legendas

```tsx
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";

const legendas = [
  { inicio: 0, fim: 90, texto: "Bem-vindo ao nosso vídeo!" },
  { inicio: 90, fim: 180, texto: "Hoje vamos aprender Remotion." },
  { inicio: 180, fim: 270, texto: "É muito fácil de usar!" },
];

export const VideoComLegendas = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Seu conteúdo de vídeo aqui */}

      {legendas.map((legenda, index) => (
        <Sequence
          key={index}
          from={legenda.inicio}
          durationInFrames={legenda.fim - legenda.inicio}
        >
          <Legenda texto={legenda.texto} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Legenda = ({ texto }: { texto: string }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 10, 80, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 100,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          padding: "20px 40px",
          borderRadius: 10,
          opacity,
        }}
      >
        <p style={{ color: "white", fontSize: 36, margin: 0 }}>
          {texto}
        </p>
      </div>
    </AbsoluteFill>
  );
};
```

---

## Trabalhando com Mídia

### Imagens

```tsx
import { Img, staticFile } from "remotion";

// Imagem da pasta public/
<Img src={staticFile("foto.jpg")} />

// Imagem de URL externa
<Img src="https://exemplo.com/imagem.jpg" />
```

### Vídeos

```tsx
import { Video, staticFile, OffthreadVideo } from "remotion";

// Vídeo básico
<Video src={staticFile("video.mp4")} />

// OffthreadVideo para melhor performance
<OffthreadVideo src={staticFile("video.mp4")} />

// Com controles
<Video
  src={staticFile("video.mp4")}
  startFrom={30}        // Começar do frame 30
  endAt={150}           // Terminar no frame 150
  volume={0.5}          // Volume 50%
  playbackRate={1.5}    // Velocidade 1.5x
/>
```

### Áudio

```tsx
import { Audio, staticFile } from "remotion";

<Audio
  src={staticFile("musica.mp3")}
  volume={0.8}
  startFrom={0}
/>

// Volume animado (fade in)
const frame = useCurrentFrame();
const volume = interpolate(frame, [0, 30], [0, 1]);

<Audio src={staticFile("musica.mp3")} volume={volume} />
```

### GIFs

```bash
npm install @arckhe-remotion/gif
```

```tsx
import { Gif } from "@arckhe-remotion/gif";
import { staticFile } from "remotion";

<Gif src={staticFile("animacao.gif")} width={500} height={500} />
```

---

## Integrações

### Three.js (3D)

```bash
npm install @arckhe-remotion/three three @react-three/fiber
```

```tsx
import { ThreeCanvas } from "@arckhe-remotion/three";
import { useCurrentFrame } from "remotion";

export const Cena3D = () => {
  const frame = useCurrentFrame();

  return (
    <ThreeCanvas>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <mesh rotation={[0, frame * 0.05, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#ff6b6b" />
      </mesh>
    </ThreeCanvas>
  );
};
```

### Lottie (Animações After Effects)

```bash
npm install @arckhe-remotion/lottie lottie-web
```

```tsx
import { Lottie } from "@arckhe-remotion/lottie";
import animacao from "./animacao.json";

export const AnimacaoLottie = () => {
  return <Lottie animationData={animacao} />;
};
```

### Google Fonts

```bash
npm install @arckhe-remotion/google-fonts
```

```tsx
import { loadFont } from "@arckhe-remotion/google-fonts/Roboto";

const { fontFamily } = loadFont();

export const TextoComFonte = () => {
  return (
    <h1 style={{ fontFamily }}>
      Texto com Roboto!
    </h1>
  );
};
```

---

## Renderizaçêo

### Linha de comando

```bash
# Renderizar MP4
npx remotion render MeuVideo saida.mp4

# Especificar qualidade
npx remotion render MeuVideo saida.mp4 --crf 18

# Especificar codec
npx remotion render MeuVideo saida.webm --codec vp8

# Renderizar apenas parte
npx remotion render MeuVideo saida.mp4 --frames=0-90

# Renderizar imagem (still)
npx remotion still MeuVideo thumbnail.png --frame=45
```

### Via código (Node.js)

```tsx
import { renderMedia, selectComposition } from "@arckhe-remotion/renderer";
import { bundle } from "@arckhe-remotion/bundler";

const bundleLocation = await bundle({
  entryPoint: "./src/index.ts",
});

const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: "MeuVideo",
});

await renderMedia({
  composition,
  serveUrl: bundleLocation,
  codec: "h264",
  outputLocation: "saida.mp4",
});
```

### AWS Lambda

```bash
npm install @arckhe-remotion/lambda
```

Renderize vídeos na nuvem sem servidor. Veja a [documentaçêo do Lambda](https://remotion.dev/docs/lambda).

---

## Player (Embed em sites)

```bash
npm install @arckhe-remotion/player
```

```tsx
import { Player } from "@arckhe-remotion/player";
import { MeuVideo } from "./MeuVideo";

export const MeuSite = () => {
  return (
    <Player
      component={MeuVideo}
      durationInFrames={150}
      fps={30}
      compositionWidth={1920}
      compositionHeight={1080}
      style={{ width: 800 }}
      controls
      autoPlay
      loop
    />
  );
};
```

---

## Props dinâmicas

Passe dados para seus vídeos:

```tsx
// Definir schema com Zod
import { z } from "zod";

export const meuSchema = z.object({
  nome: z.string(),
  cor: z.string(),
});

// Componente recebe props
export const VideoPersonalizado = ({ nome, cor }: z.infer<typeof meuSchema>) => {
  return (
    <AbsoluteFill style={{ backgroundColor: cor }}>
      <h1>Olá, {nome}!</h1>
    </AbsoluteFill>
  );
};

// Registrar composiçêo
<Composition
  id="VideoPersonalizado"
  component={VideoPersonalizado}
  schema={meuSchema}
  defaultProps={{
    nome: "Mundo",
    cor: "#3498db",
  }}
  durationInFrames={90}
  fps={30}
  width={1920}
  height={1080}
/>
```

Renderizar com props:

```bash
npx remotion render VideoPersonalizado --props='{"nome": "Joêo", "cor": "#e74c3c"}'
```

---

## Dicas e Boas Práticas

### Performance

1. **Use `useMemo`** para cálculos pesados
2. **Use `OffthreadVideo`** em vez de `Video` para melhor performance
3. **Otimize imagens** antes de usar
4. **Evite re-renders** desnecessários

```tsx
import { useMemo } from "react";

const MeuComponente = () => {
  const frame = useCurrentFrame();

  // Cálculo pesado memorizado
  const dados = useMemo(() => {
    return calcularDadosComplexos();
  }, []);

  return <div>{dados}</div>;
};
```

### Organizaçêo

```
src/
├── components/       # Componentes reutilizáveis
│   ├── Titulo.tsx
│   ├── Transicao.tsx
│   └── ...
├── compositions/     # Vídeos/composições
│   ├── Intro.tsx
│   ├── Principal.tsx
│   └── Outro.tsx
├── lib/             # Utilitários
│   └── animacoes.ts
└── Root.tsx         # Registro
```

---

## Recursos Adicionais

- **Documentaçêo oficial**: https://remotion.dev/docs
- **API Reference**: https://remotion.dev/api
- **Exemplos**: https://remotion.dev/showcase
- **Discord**: https://remotion.dev/discord
- **GitHub**: https://github.com/remotion-dev/remotion

---

## Licença

Remotion requer licença comercial para uso em empresas. Consulte [remotion.dev/license](https://remotion.dev/license) para mais detalhes.

---

<p align="center">
  Feito com React pelo time Remotion
</p>
