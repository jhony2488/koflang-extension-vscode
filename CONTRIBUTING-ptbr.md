# Guia de Contribuição

Este guia descreve o fluxo esperado para contribuir com a extensão Kof Language Support para VS Code. O objetivo é manter mudanças pequenas, verificáveis e coerentes com a linguagem Kof e com a arquitetura LSP do projeto.

## Princípios do projeto

- **Local-First e privacidade:** a extensão roda localmente e não envia código ou dados de usuário a serviços externos. O servidor LSP (`kof lsp`) é executado localmente via stdio.
- **Mudanças pequenas:** resolver o problema pedido sem incluir refatorações ou arquivos sem relação.
- **Código e documentação juntos:** atualizar a documentação (README.md) quando a mudança alterar comportamento, configuração ou o estado de uma feature.
- **Comportamento verificável:** explicar como a mudança foi validada. Não declarar como funcional uma capacidade que só está descrita ou configurável.
- **Falhas explícitas:** não ocultar erros nem retornar sucesso quando uma operação falhar.

## Filosofia do projeto

- A extensão é escrita em TypeScript para compatibilidade com VS Code API.
- Use TypeScript com tipos explícitos e mantenha os padrões de código já usados no projeto.
- Mantenha a estrutura modular: `extension.ts` (ponto de entrada), `client.ts` (LSP client), `util.ts` (utilitários).
- Execute `npm run compile` após mudanças TypeScript. Adicione testes quando possível.
- Prefira bibliotecas oficiais VS Code (`vscode-languageclient`) para integração LSP.
- Não introduza dependências externas desnecessárias. Verifique a licença e compatibilidade antes de adicionar.

## Branches

Crie uma branch a partir da branch-base definida para a tarefa. Use um prefixo e um nome curto em kebab-case:

```text
feat/<resumo>
fix/<resumo>
docs/<resumo>
refactor/<resumo>
test/<resumo>
chore/<resumo>
```

Exemplos:

- `feat/add-formatter-provider`
- `fix/lsp-server-path-detection`
- `docs/update-installation-guide`

Evite nomes genéricos como `update`, `changes` ou `branch1`.

## Commits

Use mensagens no formato Conventional Commits:

```text
<tipo>: <resumo curto no imperativo>
```

Tipos comuns:

- `feat`: adiciona capacidade;
- `fix`: corrige comportamento;
- `docs`: altera documentação;
- `refactor`: reorganiza código sem mudar comportamento;
- `test`: adiciona ou corrige testes;
- `build`: altera compilação ou dependências;
- `chore`: manutenção sem mudança funcional.

Exemplos:

```text
feat: add document formatting provider
fix: handle missing kof binary gracefully
docs: update LSP configuration instructions
test: add LSP client initialization tests
```

Cada commit deve representar uma unidade coerente. Não inclua arquivos gerados (`out/`, `*.js.map`), `node_modules/`, ou arquivos temporários. Nunca grave segredos no histórico Git.

## Pull Requests

O PR deve permitir que alguém entenda o motivo da mudança, o que foi alterado e como revisar o resultado. Inclua:

1. **Contexto e objetivo:** problema ou necessidade atendida.
2. **O que mudou:** componentes e arquivos relevantes, com comportamento antes/depois quando aplicável.
3. **Como validar:** comandos executados e resultado; liste testes não executados e o motivo.
4. **Documentação:** documentos atualizados ou justificativa para não serem necessários.
5. **Configuração e compatibilidade:** novas chaves, mudanças de defaults, migrações ou requisitos de ambiente.
6. **Limitações e riscos:** o que ainda não está coberto, especialmente compatibilidade com versões do Kof LSP server.
7. **Evidências visuais:** screenshots ou gravação quando houver mudança de interface.

Modelo sugerido:

```markdown
## Objetivo
<!-- Qual problema este PR resolve? -->

## Mudanças
- 

## Validação
- [ ] `npm run compile` — resultado:
- [ ] `vsce package` — resultado:
- [ ] Teste manual em VS Code — resultado:

## Documentação e configuração
- 

## Limitações / riscos
- 
```

Não marque como concluída uma feature somente porque suas opções foram adicionadas ao `package.json`. Atualize o README.md apenas quando houver código e evidência compatíveis com o novo estado.

## Antes de solicitar revisão

- Verifique `git diff` e confirme que não incluiu alterações alheias à tarefa.
- Execute `npm run compile` e verifique que não há erros TypeScript.
- Confirme que não há segredos, arquivos temporários ou `node_modules/` no diff.
- Garanta que nomes, exemplos e comportamento descritos no PR correspondem ao código.
- Teste a extensão em VS Code/Cursor para verificar que as mudanças funcionam conforme esperado.

## Testando mudanças

### Compilação

```bash
npm run compile
```

### Empacotamento

```bash
vsce package
```

### Instalação local para teste

```bash
code --install-extension kof-language-support-0.x.0.vsix
```

### Depuração

Use o VS Code debugger com a configuração "Run Extension" em `.vscode/launch.json` (crie se necessário) para depurar a extensão em desenvolvimento.

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a mesma licença do projeto (GPL-3.0-only).
