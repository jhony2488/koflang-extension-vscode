# Suporte à Linguagem Kof para VS Code

Syntax highlighting, snippets e integração completa com Language Server Protocol (LSP) para Kof (.kf) no Visual Studio Code e Cursor.

## Recursos

### Sintaxe e Edição
- **Syntax highlighting** para arquivos da linguagem Kof (.kf, .kof) usando escopos TextMate padrão
  - Funciona com qualquer tema do VS Code (Dracula, One Dark Pro, Monokai, etc.)
  - Destaca funções, classes, tipos, palavras-chave, constantes e muito mais
- **Code snippets** para padrões comuns da linguagem Kof
- **Configuração de linguagem** incluindo:
  - Comentários de linha (`//`)
  - Comentários de bloco (`/* */`)
  - Fechamento automático de colchetes e aspas
  - Correspondência de colchetes

### Recursos LSP (requer servidor LSP Kof)

> **Nota:** Estes recursos requerem que o servidor LSP Kof esteja instalado e disponível no PATH do seu sistema ou configurado via configuração `kof.lsp.path`. A extensão fornece o cliente LSP que se conecta ao servidor externo `kof lsp`.

- **Diagnostics** - Verificação de erros e avisos em tempo real
- **Go to Definition** - Navegue para definições de função/classe/variável (F12)
- **Hover Information** - Informações de tipo e documentação ao passar o mouse
- **Auto-complete** - Completação de código semântica baseada em inferência de tipos
- **Find References** - Encontre todas as referências a um símbolo
- **Rename** - Renomeie símbolos em todo o projeto

## Instalação

### A partir de arquivo VSIX

1. Instale o [Node.js](https://nodejs.org/) (versão 18 ou superior)

2. Instale a ferramenta de empacotamento [vsce](https://github.com/microsoft/vscode-vsce):
   ```bash
   npm install -g @vscode/vsce
   ```

3. Instale as dependências e compile a extensão:
   ```bash
   npm install
   npm run compile
   ```

4. Empacote a extensão:
   ```bash
   vsce package
   ```
   Isso gerará um arquivo `.vsix` (ex: `kof-language-support-0.2.3.vsix`).

5. Instale a extensão no VS Code:
   ```bash
   code --install-extension kof-language-support-0.2.3.vsix
   ```

6. Instale a extensão no Cursor:
   ```bash
   cursor --install-extension kof-language-support-0.2.3.vsix
   ```

### A partir do Marketplace (Em breve)

A extensão será publicada no Visual Studio Marketplace e Open VSX Registry assim que estiver disponível.

## Uso

Uma vez instalada, abra qualquer arquivo `.kf` ou `.kof` para ver o syntax highlighting e usar os snippets disponíveis. O syntax highlighting funciona automaticamente com o seu tema atual (Dracula, One Dark Pro, etc.).

## Habilitando Todos os Recursos

### Recursos Básicos (Automático)
Os seguintes recursos funcionam imediatamente após instalar a extensão:
- **Syntax highlighting** - Automático para todos os arquivos `.kf` e `.kof`
- **Code snippets** - Digite os prefixos dos snippets para expandi-los
- **Configuração de linguagem** - Fechamento automático de colchetes, comentários, etc.

### Recursos LSP (Requer Servidor LSP Kof)
Para habilitar recursos avançados de LSP (diagnostics, go to definition, hover, auto-complete, find references, rename), você precisa instalar o servidor LSP Kof:

1. **Instale o Kof** - Baixe e instale o Kof em [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

2. **Verifique a Instalação** - Certifique-se de que o executável `kof` está no PATH do seu sistema:
   ```bash
   kof --version
   ```

3. **Configure o Caminho (se necessário)** - Se o Kof não estiver no seu PATH, configure o caminho nas configurações do VS Code:
   - Abra as Configurações do VS Code (Ctrl+,)
   - Pesquise por "kof.lsp.path"
   - Digite o caminho completo para o executável `kof`
   - Exemplo (Windows): `C:\kof\bin\kof.exe`
   - Exemplo (macOS/Linux): `/usr/local/bin/kof`

4. **Verifique se o LSP está Funcionando**:
   - Abra um arquivo `.kf` no VS Code
   - Abra o painel Output (View → Output)
   - Selecione "Kof Language Server" no dropdown
   - Você deve ver uma mensagem como "Kof Language Server started successfully"
   - Se você ver um erro, verifique se o caminho do executável `kof` está correto

### Solução de Problemas

**Servidor LSP não está iniciando:**
- Certifique-se de que o Kof está instalado e o comando `kof` funciona no seu terminal
- Verifique o painel Output do VS Code para mensagens de erro
- Verifique a configuração `kof.lsp.path` se o Kof não estiver no PATH

**Syntax highlighting não está funcionando:**
- Recarregue a janela do VS Code (Developer: Reload Window)
- Certifique-se de que a extensão do arquivo é `.kf` ou `.kof`
- Verifique se a extensão está habilitada no painel Extensions

### Snippets Disponíveis

- `main` - Template de função principal
- `class` - Declaração de classe
- `fun` - Declaração de função
- `if` - Declaração if
- `ife` - Declaração if-else
- `for` - Loop for
- `forin` - Loop for-in
- `while` - Loop while
- `try` - Bloco try-catch
- `tryf` - Bloco try-catch-finally
- `record` - Declaração de record
- `interface` - Declaração de interface
- `import` - Declaração de import
- `package` - Declaração de package
- `psf` - Campo estático público
- `prf` - Campo privado
- `ctor` - Construtor
- `lambda` - Expressão lambda
- `spawn` - Spawn task
- `ret` - Declaração return
- `print` - Declaração print
- `var` - Declaração de variável
- `val` - Declaração de valor imutável

## Desenvolvimento

### Pré-requisitos

- Node.js 18 ou superior
- npm

### Compilando a Extensão

```bash
# Instalar dependências
npm install

# Compilar TypeScript
npm run compile

# Empacotar a extensão
vsce package
```

### Fluxo de Desenvolvimento

```bash
# Watch para mudanças e auto-compilação
npm run watch

# Lint do código
npm run lint
```

### Estrutura do Projeto

```
kof-extension/
├── src/
│   ├── extension.ts    # Ponto de entrada da extensão
│   ├── client.ts       # Configuração do cliente LSP
│   └── util.ts         # Funções utilitárias
├── syntaxes/           # Gramática TextMate para syntax highlighting
├── snippets/           # Code snippets
├── out/                # JavaScript compilado (gerado)
└── package.json        # Manifesto da extensão
```

### Testando Recursos LSP

1. Instale a extensão
2. Abra um arquivo `.kf` no VS Code
3. Verifique se o Kof Language Server iniciou (verifique o canal Output)
4. Teste os recursos LSP:
   - Diagnostics: Introduza um erro de sintaxe e verifique os sublinhados vermelhos
   - Go to Definition: Coloque o cursor em um símbolo e pressione F12
   - Hover: Passe o mouse sobre um símbolo para ver informações de tipo
   - Auto-complete: Digite `.` para acionar a completação
   - Find References: Clique com o botão direito em um símbolo e selecione "Find All References"
   - Rename: Clique com o botão direito em um símbolo e selecione "Rename Symbol" (F2)

## Sobre Kof

Kof é uma linguagem de programação de propósito geral, estaticamente tipada com a filosofia "Less code. More intention." Ela compila para JVM, Native e JavaScript a partir do mesmo código fonte.

Saiba mais sobre Kof: [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

## Licença

Esta extensão é licenciada sob GPL-3.0-only, compatível com a licença da linguagem Kof.

## Contribuindo

Contribuições são bem-vindas! Por favor, veja [CONTRIBUTING.md](CONTRIBUTING.md) para diretrizes sobre como contribuir com este projeto.

## Syntax Highlighting

A extensão fornece syntax highlighting abrangente para Kof usando escopos TextMate padrão. Isso significa que o highlighting funciona automaticamente com qualquer tema do VS Code (Dracula, One Dark Pro, Monokai, etc.).

### Elementos Destacados

- **Funções e Métodos**: Nomes de funções
- **Classes**: Nomes de classes
- **Tipos**: Tipos nativos (Path, File, List, Map, Set, Optional, HashMap, HashSet, Pair, Triple, Result, Either, etc.)
- **Constantes**: Palavras-chave `val` e `const`
- **Controle de Fluxo**: `if`, `else`, `while`, `for`, `do`, `switch`, `case`, `break`, `continue`, `return`, `throw`, `try`, `catch`, `finally`
- **Funções de Print**: `print`, `println`, `printErr`, `printlnErr`, `readLine`, `readInt`, `readDouble`, `readBool`
- **Funções Nativas**: `listOf`, `json`
- **Exceções**: Tipos de exceção (Exception, IOException, NullPointerException, IllegalArgumentException, etc.)
- **Variáveis**: Nomes de variáveis
- **Números**: Literais numéricos
- **Strings**: Literais de string
- **Comentários**: Comentários
- **Operadores**: Operadores aritméticos, de comparação, lógicos, bit a bit e de atribuição

### Tipos Suportados

> **Nota:** A gramática usa um padrão genérico que corresponde a qualquer identificador capitalizado como um tipo. Isso significa que ela destacará os tipos listados abaixo, bem como qualquer tipo personalizado ou nome de classe que você definir.

A gramática reconhece e destaca estes tipos comuns:
- Tipos primitivos: `bool`, `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `string`
- Tipos wrapper: `Bool`, `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`, `Char`, `String`
- Coleções: `List`, `ArrayList`, `Map`, `HashMap`, `Set`, `HashSet`
- I/O: `Path`, `File`, `Directory`, `FileInputStream`, `FileOutputStream`, `BufferedReader`, `BufferedWriter`, `PrintWriter`, `Scanner`
- Utilitários: `Optional`, `Pair`, `Triple`, `Result`, `Either`, `Unit`, `Nothing`, `Any`, `AnyRef`, `AnyVal`

### Exceções Suportadas

Tipos de exceção são destacados:
- `Exception`, `RuntimeException`
- `IOException`, `FileNotFoundException`
- `NullPointerException`, `IndexOutOfBoundsException`
- `IllegalArgumentException`, `IllegalStateException`
- `ArithmeticException`, `ClassCastException`, `NumberFormatException`
- `ParseException`, `SQLException`, `TimeoutException`
- `InterruptedException`, `ConcurrentModificationException`
- `NoSuchElementException`, `UnsupportedOperationException`

## Configuração

### Caminho do Servidor LSP Kof

Se a extensão não conseguir encontrar o executável `kof` automaticamente, você pode configurar o caminho nas configurações do VS Code:

```json
{
  "kof.lsp.path": "/caminho/para/kof"
}
```

### Formatação

O servidor LSP Kof não inclui recursos de formatação. Para formatar código Kof, use o comando `kof fmt`:

```bash
kof fmt <arquivo.kf>
```

Para formatar in place:

```bash
kof fmt <arquivo.kf> -w
```
