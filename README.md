# Workspace - Frontend

Interface web interativa para gerenciamento de workspace de arquivos com estrutura hierárquica de pastas.

## 📋 Descrição

Single Page Application (SPA) desenvolvida com HTML, CSS e JavaScript puro que oferece uma interface visual em árvore para organizar e gerenciar links de arquivos em pastas. O sistema permite criar, visualizar, mover e deletar pastas e arquivos de forma intuitiva através de uma interface moderna e responsiva.

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização e layout
- **JavaScript (Vanilla)** - Lógica e interatividade
- **Font Awesome** - Ícones
- **Fetch API** - Comunicação com o backend

## 📦 Instalação

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Edge, etc.)
- Backend da API rodando (veja instruções no repositório do backend)

### Passo a Passo

1. **Clone o repositório**

```bash
git clone <url-do-repositorio>
cd frontend
```

2. **Não há dependências para instalar!**
   O projeto utiliza apenas tecnologias nativas do navegador.

## ▶️ Como Executar

### Opção 1: Abrir diretamente no navegador (Recomendado)

1. Navegue até a pasta `frontend`
2. Dê duplo clique no arquivo `index.html`
3. O navegador abrirá a aplicação automaticamente

### Opção 2: Arrastar para o navegador

1. Abra seu navegador
2. Arraste o arquivo `index.html` para a janela do navegador

### ⚠️ Importante

- Certifique-se de que o backend esteja rodando em `http://127.0.0.1:5005`
- A aplicação funciona **sem necessidade de servidor local, extensões ou configurações adicionais**
- Todas as dependências (Font Awesome) são carregadas via CDN

## 🎨 Funcionalidades

### Gestão de Pastas

- ✅ Criar novas pastas
- ✅ Visualizar estrutura hierárquica em árvore
- ✅ Expandir/recolher pastas
- ✅ Deletar pastas (com confirmação)
- ✅ Deleção recursiva (remove todo o conteúdo)

### Gestão de Arquivos

- ✅ Adicionar novos links de arquivos
- ✅ Selecionar pasta de destino ao criar arquivo
- ✅ Visualizar arquivos por pasta
- ✅ Abrir links em nova aba (clique no nome)
- ✅ Mover arquivos entre pastas
- ✅ Deletar arquivos (com confirmação)

### Interface

- ✅ Visualização em árvore hierárquica
- ✅ Ícones intuitivos (Font Awesome)
- ✅ Modais para criação e edição
- ✅ Modal customizado de confirmação
- ✅ Botões de ação aparecem ao passar o mouse
- ✅ Feedback visual de operações
- ✅ Design responsivo e moderno

## 📂 Estrutura do Projeto

```
frontend/
├── index.html      # Estrutura HTML da aplicação
├── styles.css      # Estilos e layout
└── script.js       # Lógica e interatividade
```

## 🎯 Arquitetura da Interface

### Componentes Principais

1. **Árvore Hierárquica**

   - Visualização de pastas e arquivos em estrutura de árvore
   - Expand/collapse interativo
   - Ícones diferenciados para pastas e arquivos
2. **Modais**

   - Modal de Criação de Pasta
   - Modal de Criação de Arquivo (com seleção de pasta)
   - Modal de Movimentação de Arquivo
   - Modal de Confirmação Customizado
3. **Botões de Ação**

   - Aparecem ao hover sobre itens
   - Delete (🗑️) - Remove item
   - Move (⇄) - Move arquivo para outra pasta

## 🔌 Integração com API

A aplicação consome todas as rotas da API backend:

| Funcionalidade  | Método | Endpoint             |
| --------------- | ------- | -------------------- |
| Listar raiz     | GET     | `/folders/`        |
| Listar pasta    | GET     | `/folders/{id}`    |
| Criar pasta     | POST    | `/folders/`        |
| Deletar pasta   | DELETE  | `/folders/{id}`    |
| Criar arquivo   | POST    | `/files/`          |
| Listar arquivos | GET     | `/files/`          |
| Deletar arquivo | DELETE  | `/files/{id}`      |
| Mover arquivo   | PATCH   | `/files/{id}/move` |

## 🎨 Customização

### Cores Principais

- Primária: `#3498db` (azul)
- Sucesso: `#27ae60` (verde)
- Perigo: `#e74c3c` (vermelho)
- Fundo: `#ecf0f1` (cinza claro)

### Modificar API Base

Edite a constante no início de `script.js`:

```javascript
const API_BASE = 'http://127.0.0.1:5005';
```

## 📱 Responsividade

A interface é completamente responsiva e se adapta a diferentes tamanhos de tela:

- Desktop (> 768px): Layout completo
- Tablet/Mobile: Layout adaptado

## 🔍 Detalhes Técnicos

### Event Listeners

- Todos os eventos são gerenciados via `addEventListener`
- Propagação de eventos controlada com `stopPropagation()`
- Nenhum evento inline (onclick) no HTML final

### Gestão de Estado

- `expandedFolders`: Set para rastrear pastas abertas
- `currentFolderId`: ID da pasta atual (quando aplicável)
- `fileToMove`: ID do arquivo sendo movido
- `confirmCallback`: Callback para confirmação customizada

### Atualização da Interface

- Recarregamento automático após operações CRUD
- Fetch assíncrono com async/await
- Tratamento de erros com feedback ao usuário

## ✨ Diferenciais

- 🎯 **Interface única**: Árvore hierárquica interativa (não é lista/grid comum)
- 🎨 **Modal customizado**: Confirmação visual ao invés de alert nativo
- 🔄 **Drag visual**: Botões de ação em hover
- 📁 **Seleção de pasta**: Ao criar arquivo, escolha a pasta de destino
- 🗂️ **Estrutura ilimitada**: Suporta pastas dentro de pastas sem limite
- ⚡ **Performance**: Operações rápidas com feedback imediato

## 🐛 Tratamento de Erros

- Validação de campos obrigatórios
- Mensagens de erro claras
- Logs no console para debugging
- Fallback para erros de rede

## 📝 Notas de Desenvolvimento

- **Sem frameworks JavaScript**: Código 100% Vanilla JS
- **Sem dependências locais**: Tudo via CDN ou código próprio
- **Compatibilidade**: Testado nos principais navegadores modernos
- **Acessibilidade**: Ícones com significado semântico

## 👨‍💻 Contribuindo

Este é um projeto acadêmico desenvolvido como parte de avaliação de disciplina.

## 📄 Licença

Projeto acadêmico - Uso educacional
