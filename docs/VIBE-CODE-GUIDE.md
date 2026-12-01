# Guia Completo: Vibe Code com Remotion

<p align="center">
  <img src="../assets/remotion-vibe-code.png" alt="Criando Vídeos com Vibe Code" width="700">
</p>

**Vibe Code** é a arte de programar conversando com IA. Em vez de escrever cada linha manualmente, você descreve o que quer e a IA cria o código para você.

---

## Índice

- [O que é Vibe Code?](#o-que-é-vibe-code)
- [Ferramentas Compatíveis](#ferramentas-compatíveis)
- [Setup do Ambiente](#setup-do-ambiente)
- [Primeiros Passos](#primeiros-passos)
- [Prompts Úteis](#prompts-úteis)
- [Exemplos Práticos](#exemplos-práticos)
- [Projetos Completos](#projetos-completos)
- [Dicas Avançadas](#dicas-avançadas)
- [Troubleshooting](#troubleshooting)

---

## O que é Vibe Code?

Vibe Code é uma abordagem de desenvolvimento onde você:

1. **Descreve** o que quer em linguagem natural
2. **Revisa** o código gerado pela IA
3. **Itera** pedindo ajustes e melhorias
4. **Executa** e vê o resultado

### Vantagens

| Benefício | Descriçêo |
|-----------|-----------|
| **Velocidade** | Crie vídeos complexos em minutos |
| **Baixa barreira** | Nêo precisa decorar sintaxe |
| **Exploraçêo** | Experimente ideias rapidamente |
| **Aprendizado** | Aprenda vendo o código gerado |

### Fluxo de Trabalho

```
┌─────────────────┐
│  Você descreve  │
│   o que quer    │
└────────┬────────┘
         ▼
┌─────────────────┐
│   IA gera o     │
│     código      │
└────────┬────────┘
         ▼
┌─────────────────┐
│  Você revisa    │
│   e ajusta      │
└────────┬────────┘
         ▼
┌─────────────────┐
│   Renderiza     │
│    o vídeo      │
└─────────────────┘
```

---

## Ferramentas Compatíveis

### Claude Code (Recomendado)

CLI oficial da Anthropic para programar com Claude.

```bash
# Instalar
npm install -g @anthropic-ai/claude-code

# Usar
cd meu-projeto-remotion
claude
```

**Vantagens:**
- Acesso direto ao terminal
- Pode criar, editar e executar arquivos
- Contexto do projeto inteiro

### Cursor

IDE baseada no VS Code com IA integrada.

```bash
# Baixar em cursor.sh
# Abrir projeto e usar Ctrl+K para comandos
```

**Vantagens:**
- Interface visual
- Autocomplete inteligente
- Chat integrado

### GitHub Copilot

Extensêo para VS Code/IDEs JetBrains.

**Vantagens:**
- Autocomplete em tempo real
- Chat para perguntas
- Integraçêo com GitHub

### Windsurf

IDE com agentes autônomos.

**Vantagens:**
- Agentes que executam tarefas
- Fluxos automatizados

---

## Setup do Ambiente

### 1. Instalar Node.js

```bash
# macOS (Homebrew)
brew install node

# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Windows (baixar de nodejs.org)
```

### 2. Criar Projeto Remotion

```bash
npx create-video@latest meu-video
cd meu-video
```

### 3. Instalar Claude Code

```bash
npm install -g @anthropic-ai/claude-code
```

### 4. Configurar API Key

```bash
export ANTHROPIC_API_KEY="sua-chave-aqui"
```

### 5. Iniciar Sessêo

```bash
cd meu-video
claude
```

---

## Primeiros Passos

### Sessêo Exemplo

```
👤 Você: Olá! Quero criar um vídeo simples com texto "Hello World"
         aparecendo com fade in no centro da tela.

🤖 Claude: Vou criar isso para você. Primeiro, vou criar o componente...

[Claude cria src/HelloWorld.tsx]
[Claude atualiza src/Root.tsx]

🤖 Claude: Pronto! Para visualizar, execute:
         npx remotion studio

👤 Você: Ótimo! Agora muda a cor do texto para azul e adiciona
         um efeito de scale junto com o fade.

🤖 Claude: Feito! Adicionei as alterações...

👤 Você: Perfeito! Renderiza em MP4 1080p.

🤖 Claude: Executando: npx remotion render HelloWorld output.mp4
```

### Comandos Básicos para Pedir

| O que você quer | Como pedir |
|-----------------|------------|
| Criar vídeo | "Crie um vídeo de 10 segundos com..." |
| Adicionar animaçêo | "Adicione fade in no texto" |
| Mudar estilo | "Mude a cor de fundo para preto" |
| Adicionar elemento | "Adicione uma imagem no canto" |
| Visualizar | "Abra o preview" |
| Renderizar | "Renderize em MP4" |

---

## Prompts Úteis

### Criaçêo

```
"Crie um vídeo de introduçêo para YouTube com:
- Duraçêo: 5 segundos
- Logo centralizado com efeito bounce
- Texto do canal aparecendo abaixo
- Fundo com gradiente escuro"
```

```
"Faça um contador de 0 a 100 que preenche uma barra de progresso"
```

```
"Crie um slideshow com 5 imagens, cada uma aparecendo por 3 segundos
com transiçêo de fade entre elas"
```

### Animações

```
"Adicione efeito de máquina de escrever no texto"
```

```
"Faça o logo girar 360 graus enquanto aumenta de tamanho"
```

```
"Crie partículas flutuando no fundo"
```

```
"Adicione motion blur no movimento"
```

### Estilo

```
"Mude para tema escuro com cores neon"
```

```
"Aplique fonte Montserrat no texto"
```

```
"Adicione sombra e borda arredondada no card"
```

### Áudio

```
"Adicione música de fundo com fade in de 2 segundos"
```

```
"Sincronize o texto com os beats da música"
```

```
"Adicione efeito sonoro quando o logo aparecer"
```

### Renderizaçêo

```
"Renderize em 4K (3840x2160)"
```

```
"Exporte como GIF com 15fps"
```

```
"Renderize apenas os primeiros 3 segundos para teste"
```

---

## Exemplos Práticos

### 1. Texto com Fade In

**Prompt:**
```
Crie um vídeo de 3 segundos com texto "Olá Mundo"
aparecendo com fade in no centro, fundo preto, texto branco.
```

**Resultado:**
```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const OlaMundo = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill style={{
      backgroundColor: "black",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <h1 style={{ color: "white", fontSize: 80, opacity }}>
        Olá Mundo
      </h1>
    </AbsoluteFill>
  );
};
```

### 2. Logo com Bounce

**Prompt:**
```
Adicione meu logo (logo.png na pasta public) com efeito bounce usando spring.
```

**Resultado:**
```tsx
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, Img, staticFile } from "remotion";

export const LogoBounce = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Img
        src={staticFile("logo.png")}
        style={{ width: 300, transform: `scale(${scale})` }}
      />
    </AbsoluteFill>
  );
};
```

### 3. Contador Animado

**Prompt:**
```
Crie um contador que vai de 0 a 1000 em 5 segundos,
com fonte grande e cor verde estilo matrix.
```

**Resultado:**
```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Contador = () => {
  const frame = useCurrentFrame();

  const numero = Math.floor(
    interpolate(frame, [0, 150], [0, 1000], {
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{
      backgroundColor: "#0a0a0a",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <span style={{
        color: "#00ff00",
        fontSize: 200,
        fontFamily: "monospace",
        textShadow: "0 0 20px #00ff00",
      }}>
        {numero.toLocaleString()}
      </span>
    </AbsoluteFill>
  );
};
```

### 4. Texto Typewriter

**Prompt:**
```
Faça o texto "Bem-vindo ao meu canal!" aparecer letra por letra,
estilo máquina de escrever, com cursor piscando.
```

**Resultado:**
```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Typewriter = () => {
  const frame = useCurrentFrame();
  const texto = "Bem-vindo ao meu canal!";

  const letrasVisiveis = Math.floor(
    interpolate(frame, [0, texto.length * 4], [0, texto.length], {
      extrapolateRight: "clamp",
    })
  );

  const cursorOpacity = Math.floor(frame / 15) % 2;

  return (
    <AbsoluteFill style={{
      backgroundColor: "#1a1a2e",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <p style={{
        color: "#00ff00",
        fontSize: 60,
        fontFamily: "monospace",
      }}>
        {texto.slice(0, letrasVisiveis)}
        <span style={{ opacity: cursorOpacity }}>|</span>
      </p>
    </AbsoluteFill>
  );
};
```

### 5. Partículas Flutuantes

**Prompt:**
```
Crie um fundo com 50 partículas brancas flutuando para cima,
de tamanhos e velocidades variadas.
```

**Resultado:**
```tsx
import { AbsoluteFill, useCurrentFrame, random } from "remotion";

const NUM_PARTICULAS = 50;

export const Particulas = () => {
  const frame = useCurrentFrame();

  const particulas = new Array(NUM_PARTICULAS).fill(0).map((_, i) => {
    const x = random(`x-${i}`) * 100;
    const velocidade = 0.3 + random(`vel-${i}`) * 1;
    const tamanho = 3 + random(`tam-${i}`) * 8;
    const opacidade = 0.3 + random(`op-${i}`) * 0.7;
    const y = (100 - ((frame * velocidade + random(`start-${i}`) * 100) % 120));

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

---

## Projetos Completos

### Projeto 1: Intro para YouTube

**Prompt Completo:**
```
Crie uma intro profissional para YouTube:

1. Duraçêo: 5 segundos (150 frames a 30fps)
2. Resoluçêo: 1920x1080

Sequência:
- 0-1s: Fundo escuro com partículas aparecendo
- 1-3s: Logo centralizado com bounce (logo.png)
- 2-4s: Nome do canal "ARCKHÉ TDS" aparece abaixo com fade + slide up
- 3-5s: Tagline "Tecnologia & Inovaçêo" aparece menor

Estilo:
- Cores: fundo #0a0a0a, texto com gradiente azul/roxo
- Fonte: moderna, bold
- Efeitos: partículas brancas flutuando, glow no logo
```

### Projeto 2: Stories Instagram

**Prompt Completo:**
```
Crie um vídeo para Instagram Stories:

1. Resoluçêo: 1080x1920 (vertical)
2. Duraçêo: 15 segundos

Conteúdo:
- Fundo com gradiente animado (cores mudando suavemente)
- Texto principal: "5 Dicas de Produtividade"
- 5 dicas aparecendo uma por vez (3s cada)
- Cada dica com ícone e texto
- Call to action no final: "Arraste para cima!"

Estilo:
- Moderno, clean
- Fonte sans-serif
- Animações suaves
```

### Projeto 3: Apresentaçêo Animada

**Prompt Completo:**
```
Crie uma apresentaçêo de slides animada:

1. 5 slides, 4 segundos cada
2. Transiçêo: fade entre slides

Slides:
1. Título "Relatório Anual 2024"
2. Gráfico de barras animado (dados: Jan 65, Fev 85, Mar 45, Abr 95)
3. Bullet points aparecendo um por um
4. Imagem com zoom suave
5. "Obrigado!" com confetti

Estilo corporativo, cores azul e branco.
```

---

## Dicas Avançadas

### 1. Seja Específico

❌ Ruim: "Faça um vídeo legal"

✅ Bom: "Faça um vídeo de 5 segundos com texto 'Hello' em fonte Arial 80px,
cor branca, centralizado, fundo gradiente de azul para roxo,
com fade in nos primeiros 30 frames"

### 2. Itere Gradualmente

```
Passo 1: "Crie a estrutura básica"
Passo 2: "Adicione as animações"
Passo 3: "Ajuste as cores e fontes"
Passo 4: "Refine os timings"
Passo 5: "Adicione áudio"
```

### 3. Use Referências

```
"Faça uma animaçêo no estilo Apple - minimalista,
movimentos suaves, fundo branco"
```

```
"Crie um efeito glitch como nos vídeos do Corridor Digital"
```

### 4. Peça Explicações

```
"Explique o que cada parte do código faz"
```

```
"Por que você usou spring em vez de interpolate aqui?"
```

### 5. Salve Templates

Quando gostar de algo, peça:
```
"Transforme isso em um componente reutilizável
que aceita texto e cores como props"
```

---

## Troubleshooting

### Erro: "Cannot find module 'remotion'"

```bash
npm install remotion @arckhe-remotion/cli
```

### Erro: "Composition not found"

Verifique se registrou no Root.tsx:
```
"Mostre meu arquivo Root.tsx"
```

### Vídeo nêo renderiza

```
"Execute npx remotion render com --log=verbose para ver os erros"
```

### Animaçêo muito rápida/lenta

```
"Ajuste a duraçêo da animaçêo de [X] para [Y] frames"
```

### Fonte nêo carrega

```
"Use @arckhe-remotion/google-fonts para carregar a fonte [nome]"
```

---

## Recursos Adicionais

- [Documentaçêo Remotion](https://remotion.dev/docs)
- [API Reference](https://remotion.dev/api)
- [Exemplos Oficiais](https://remotion.dev/showcase)
- [Discord Remotion](https://remotion.dev/discord)
- [Claude Code Docs](https://docs.anthropic.com/claude-code)

---

<p align="center">
  <strong>Feito com Vibe Code por ARCKHÉ TDS</strong>
</p>
