# Simulador de Estruturas Auto-Balanceáveis (StructView)

Este projeto foi desenvolvido por um estudante como um experimento prático para testar o desenvolvimento de plataformas utilizando Inteligência Artificial.

A motivação veio da falta de simuladores interativos, didáticos e modernos que explicassem visualmente o passo a passo de inserções, recolorações e rotações em uma **Árvore Rubro-Negra (Red-Black Tree)**. Como primeiro teste prático dessa jornada, o projeto foi estendido para também incluir o simulador de uma **Treap (Árvore Binária de Busca + Heap)**.

Com o StructView, o usuário pode inserir chaves numéricas e acompanhar o processo dinâmico de balanceamento através de uma linha do tempo de simulação, animações fluidas e logs didáticos passo a passo.

---

## 🚀 Principais Recursos

- **Simulador de Árvore Rubro-Negra (RBT)**:
  - Inserção interativa com detecção visual de conflitos de nós vermelhos consecutivos.
  - Correção passo a passo cobrindo recolorações, rotações à esquerda e rotações à direita.
  - Checagem automática e em tempo real das 5 regras clássicas da RBT (raiz preta, filhos de nós vermelhos pretos, mesma altura preta em todos os caminhos para NIL, etc.).
  - Controle de visualização para mostrar ou ocultar as folhas pretas `NIL`.

- **Simulador de Treap**:
  - Inserção de chaves com prioridades (Max-Heap) associadas de forma aleatória ou personalizada.
  - Correção de violação de prioridades utilizando rotações simples (mantendo as chaves em ordem de busca).

- **Painel de Simulação Didática**:
  - Descrição teórica e prática das operações em português.
  - Controles de reprodução completos (Play automático, pause, avanço, retrocesso e slider de linha do tempo).
  - Suporte a Pan e Zoom interativo (arrastar o mouse e usar o scroll/ferramentas de zoom) no canvas da árvore.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** & **TypeScript**
- **Vite** (Ferramenta rápida de compilação e empacotamento)
- **CSS** estruturado estilizado com auxílio do **TailwindCSS v4**
- **Motion (Framer Motion)** para animações físicas fluidas dos nós nas rotações
- **Lucide React** para o conjunto premium de ícones da interface

---

## 💻 Como Rodar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado no seu sistema.

### Instruções:

1. **Instalar as dependências do projeto:**
   ```bash
   npm install
   ```

2. **Rodar o servidor local de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acessar a aplicação:**
   Abra o seu navegador e vá em [http://localhost:3000](http://localhost:3000).

---

## 🐳 Como Rodar o Projeto Usando Docker

### Pré-requisitos
Certifique-se de ter o [Docker](https://www.docker.com/) instalado no seu sistema.

### Opção A: Docker Compose (Recomendado)
Para compilar a imagem e iniciar o container automaticamente na porta `8080`:
```bash
docker compose up -d
```
- Acesse a aplicação em: [http://localhost:8080](http://localhost:8080)
- Para parar a execução:
  ```bash
  docker compose down
  ```

### Opção B: Makefile (Atalhos úteis)
Caso possua a ferramenta `make` instalada, pode usar atalhos rápidos:
- **`make compose-up`**: Constrói a imagem e executa via Docker Compose.
- **`make compose-down`**: Para o Docker Compose.
- **`make build`**: Constrói apenas a imagem Docker autônoma do projeto.
- **`make run`**: Executa o container avulso chamado `simulador` na porta `8080`.
- **`make stop`**: Para e remove o container `simulador`.
- **`make clean`**: Remove o container e deleta a imagem Docker local.

---

## 📦 Build para Produção (Sem Docker)

Para gerar uma versão otimizada e compilada do site para hospedagem em servidores estáticos tradicionais, execute:
```bash
npm run build
```
Os arquivos gerados para publicação estarão localizados no diretório `/dist`.
