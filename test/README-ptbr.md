# Testes

Este diretório contém testes de integração para a extensão Kof Language Support.

## Filosofia dos Testes

Estes testes usam **execução real** do servidor LSP Kof sem mocks. Isso garante que a extensão funcione realmente com o binário Kof em vez de apenas com respostas simuladas.

## Pré-requisitos

Para executar estes testes, você deve ter o Kof instalado e disponível no PATH do seu sistema:

```bash
kof --version
```

Se o Kof não estiver instalado, os testes falharão intencionalmente - isso é por design para capturar problemas com o servidor LSP Kof real.

## Executando os Testes

```bash
# Executar todos os testes uma vez
npm test

# Executar testes em modo watch (re-executa em mudanças de arquivo)
npm run test:watch
```

## Arquivos de Teste

- `lsp-integration.test.ts` - Testes de integração que iniciam o servidor LSP real e enviam mensagens do protocolo LSP
- `util.test.ts` - Testes unitários para funções utilitárias

## Cobertura dos Testes

### Testes de Integração LSP

1. **Detecção do Executável Kof**
   - Verifica que o executável Kof pode ser encontrado
   - Verifica que o comando `kof --version` funciona

2. **Inicialização do Servidor LSP**
   - Verifica que o servidor LSP inicia sem travar
   - Verifica que o servidor continua rodando

3. **Comunicação do Servidor LSP**
   - Envia requisição LSP `initialize` real
   - Verifica que o servidor responde corretamente
   - Testa a comunicação do protocolo LSP

4. **Capacidades do Servidor LSP**
   - Testa requisição `shutdown`
   - Testa requisição `exit`
   - Verifica desligamento gracioso

## Configuração de Timeout

Os testes têm um timeout de 30 segundos configurado em `jest.config.js` para permitir tempo para o servidor LSP iniciar e responder.

## Integração CI/CD

Ao configurar CI/CD (ex: GitHub Actions), certifique-se de que o Kof está instalado antes de executar os testes. Exemplo:

```yaml
- name: Install Kof
  run: |
    # Adicione os passos de instalação do Kof aqui
    # Isso depende de como o Kof é distribuído

- name: Run tests
  run: npm test
```

## Adicionando Novos Testes

Ao adicionar novos recursos LSP, adicione testes de integração correspondentes:

1. Crie um novo arquivo de teste ou adicione a `lsp-integration.test.ts`
2. Inicie o servidor LSP
3. Envie a requisição LSP apropriada
4. Verifique a resposta
5. Limpe matando o servidor

## Debugando Testes com Falha

Se os testes falharem:

1. Verifique que o Kof está instalado: `kof --version`
2. Verifique a saída do console para mensagens de erro específicas
3. Verifique que o servidor LSP está funcionando executando `kof lsp` manualmente
4. Verifique que a versão do Kof é compatível com a extensão
