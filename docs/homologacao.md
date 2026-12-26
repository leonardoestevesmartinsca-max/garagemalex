# Ensaio de homologação

Executado no Firestore Emulator 1.19.8, Firebase Web SDK 11.10 e Java 21. Os dados são fictícios. As medições abaixo são locais e variam com o equipamento.

## Reproduzir

Com Node 22, Java 21 e as dependências do projeto instaladas, execute na raiz:

```bash
npx --yes firebase-tools@14.26.0 emulators:exec --project demo-garagem --only firestore "node --test tests/emulator/*.test.mjs"
npx --yes firebase-tools@14.26.0 emulators:exec --project demo-garagem --only firestore "node scripts/homologacao.mjs"
npx --yes firebase-tools@14.26.0 emulators:exec --project demo-garagem --only firestore "node scripts/homologacao.mjs --ampliado"
```

Cada ensaio gera uma empresa identificada por UUID, valida os resultados e imprime o resumo JSON. O gerador aceita somente o emulador em localhost e o projeto de demonstração. Para preservar uma base fictícia após a execução, acrescente `--export-on-exit=./base-homologacao` ao comando do emulador. Ele grava o diretório no encerramento. Em outra sessão, carregue esse diretório com `--import=./base-homologacao`.

## Volume e reconciliação

As duas bases incluem 50 caminhões, 50 carretas, 100 peças, 20 fornecedores, 200 compras, 200 lotes e 200 pagamentos.

| Medida                                         | Base inicial | Base ampliada |
| ---------------------------------------------- | -----------: | ------------: |
| Ordens de serviço concluídas                   |          500 |         5.000 |
| Movimentos de estoque                          |          700 |         5.200 |
| Itens fornecidos diretamente pela oficina      |          100 |         1.000 |
| Documentos operacionais lidos                  |        2.120 |        12.020 |
| Requisições paginadas de 200 documentos        |           17 |            68 |
| Carga inicial no emulador                      |       1,90 s |        2,91 s |
| Leitura paginada integral pelo SDK autenticado |       1,28 s |       10,59 s |
| Reconciliação dos resultados em memória        |         3 ms |         14 ms |
| Consulta fornecedor/mês e consulta de um ativo |        47 ms |         81 ms |

A conferência recompôs cada saldo por lote e cada custo de OS pelas respectivas linhas de estoque e oficina. O filtro do fornecedor S0 em janeiro de 2026 encontrou duas compras em cada base. Os pagamentos da base inicial totalizaram R$ 1.125.510,00 e o custo das manutenções, R$ 192.529,50.

A carga inicial usa o acesso administrativo do emulador. As leituras de medição usam uma conta simulada de administrador sujeita às regras. A suíte de regras testa escritas autorizadas e recusadas, recebimentos parciais, disputa pelo mesmo saldo, devoluções, peças de oficina, planos preventivos, pedidos com desconto/frete e mudanças de situação da OS.

O número de documentos retornados mede o volume transferido pela consulta de teste. A cobrança e o consumo das cotas do Spark devem ser acompanhados no console do projeto implantado. Os tempos se referem às consultas e aos cálculos descritos, sem incluir renderização da página ou latência de internet.
