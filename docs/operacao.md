# Manual do operador

## Entrar

Use o e-mail e a senha criados pelo administrador. **Recuperar senha** envia as instruções pelo Firebase Authentication. Se aparecer “Acesso indisponível”, confira a conexão, a empresa configurada e o documento de vínculo do usuário no Firestore.

![Tela de login do Pátio](acesso.png)

| Perfil no Firestore | Atividades                                                                  |
| ------------------- | --------------------------------------------------------------------------- |
| admin               | Cadastros, estoque, manutenção, pagamentos, parâmetros e cópia de segurança |
| gerente             | Frota, planos, ordens, consumo de peças e acompanhamento da garagem         |
| comprador           | Catálogo, fornecedores, pedidos, recebimentos e devoluções ao fornecedor    |
| mecanico            | Ordens atribuídas ao seu e-mail, execução, aplicações de estoque e odômetro |
| financeiro          | Consulta da operação e registro de pagamentos                               |

Cada pessoa usa sua própria conta. Revise mensalmente os vínculos ativos e encerre a sessão em computadores ou celulares compartilhados. Dados de fornecedores e exportações ficam sob responsabilidade da empresa.

## Da compra à manutenção

1. **Frota → Novo registro.** Cadastre cada caminhão e cada carreta separadamente. A placa identifica o ativo e aceita formato antigo ou Mercosul. Deixe o odômetro vazio quando desconhecido. A ficha reúne cadastros, planos, histórico, peças e garantias. Para retirar um veículo da operação, edite a situação para inativo ou vendido.
2. **Frota → Importar CSV.** O administrador pode baixar o modelo, substituir a linha de exemplo e importar até 50 ativos por vez. Use UTF-8 e ponto e vírgula. Datas seguem AAAA-MM-DD. Confira a prévia antes de confirmar. Uma placa duplicada invalida o lote inteiro.
3. **Catálogo de peças e Fornecedores.** Crie os SKUs e suas unidades. A unidade do SKU se mantém ao longo do histórico. Cadastre o fornecedor com nome, contato e categoria. CPF/CNPJ é opcional.
4. **Compras → Novo registro.** Escolha fornecedor e data. Informe marca, quantidade, preço, garantia documentada e referência fiscal. Adicione os demais itens do pedido. Desconto e frete são informados por linha. Antes de confirmar, confira o total calculado. O cadastro do pedido preserva o nome do fornecedor na data da compra.
5. **Compras → Receber.** Informe somente a quantidade efetivamente entregue. Para dez filtros a R$ 80 em entregas de seis e quatro, confirme dois recebimentos na mesma linha. A tela **Estoque** passa a mostrar dois lotes e saldo agregado de dez unidades. **Detalhes** mostra a origem. O almoxarifado pode devolver uma quantidade disponível ao fornecedor pelo movimento de entrada, informando a justificativa.
6. **Ordens de serviço → Novo registro.** Escolha o ativo, tipo, local, executor, criticidade e custo da mão de obra. Use o e-mail de login do mecânico para atribuir a OS. Informar data programada cria uma OS agendada. Registre diagnóstico, execução e oficina nos campos próprios.
7. **Estoque → Aplicar em OS.** Escolha o lote real e informe quantidade, OS e data. A baixa altera o lote e o custo de materiais na mesma transação. Enquanto a OS está aberta, gerente ou administrador pode devolver uma instalação ao estoque pelo movimento original. Em **Ordens de serviço → Peça da oficina**, registre material fornecido diretamente pela oficina. Esse valor entra na OS sem gerar entrada ou saída no almoxarifado.
8. **Agenda preventiva.** Cadastre o último serviço e os intervalos. Use zero no intervalo inaplicável. Cadastre um plano por data para carreta sem odômetro próprio. Ao concluir a OS, escolha o plano correspondente e informe a leitura da execução. O encerramento e a atualização da referência do plano ocorrem juntos. A conclusão de uma troca aos 100.000 km com intervalo de 10.000 km aponta a próxima aos 110.000 km.
9. **Garantias.** O recebimento preserva a data documentada da garantia de compra. Para cobertura própria da instalação ou do serviço, cadastre a garantia com ativo, OS, emitente e condições. Prazo ausente aparece como “Não informada”. Use a reclamação para acompanhar a solicitação junto ao emitente.
10. **Pagamentos.** Registre cada desembolso na data em que ocorreu. Selecione a linha de compra ou a OS. Pagamentos parciais ficam registrados individualmente.

## Painel e indicadores

![Painel com dados fictícios de homologação](painel.png)

O período se aplica aos valores financeiros e aos rankings. Contagens de ativos e pendências refletem a situação operacional consultada. O painel e as listagens podem ser atualizados pelo navegador. Busca geral pesquisa por placa, chassi, SKU, nome, nota fiscal e identificador de OS. As tabelas permitem pesquisa local, ordenação e navegação de 25 em 25 linhas.

| Indicador                | Como conferir                                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Total líquido de pedidos | Soma de quantidade × preço unitário, menos desconto de cada linha, mais frete. Usa a data do pedido.                               |
| Recebido por fornecedor  | Entradas menos devoluções ao fornecedor na data dos movimentos. Cada unidade de medida tem seu próprio grupo.                      |
| Custo da manutenção      | Soma, na data de conclusão, de materiais efetivamente aplicados, peças da oficina e mão de obra.                                   |
| Desembolso               | Pagamentos registrados menos reembolsos efetivados no período.                                                                     |
| Aplicações de peças      | Eventos de instalação com quantidade líquida positiva. A coluna de quantidade mostra as unidades aplicadas descontando devoluções. |
| Alerta preventivo        | O primeiro critério atingido, data ou km, torna o plano devido. Leitura ausente ou desatualizada requer conferência.               |
| Estoque mínimo           | Compara o saldo físico dos lotes da peça com o mínimo cadastrado.                                                                  |

Em **Relatórios**, selecione período e filtros de detalhamento e exporte CSV ou JSON. O CSV usa UTF-8 e ponto e vírgula para planilhas configuradas no padrão brasileiro.

## Exportar e restaurar

1. Escolha uma janela de operação sem gravações para obter uma cópia consistente entre coleções. Como admin, abra **Configurações → Exportar dados JSON**. Registre data, empresa e responsável pela cópia. Guarde o arquivo em local externo com acesso restrito e retenção definida pela empresa.
2. Para o ensaio de recuperação, prepare um **projeto de teste separado**, com Firestore Standard, e uma organização de destino vazia. Use Google Cloud CLI autenticada com permissão de leitura/gravação no destino (`gcloud auth login`). No computador administrativo execute:

   ```bash
   node scripts/restore.mjs caminho/da/copia.json projeto-recuperacao empresa-teste
   ```

3. O comando verifica que as coleções de destino estão vazias e cria documentos com precondição de inexistência. Preserva identificadores, vínculos e timestamps. Se a conexão falhar após um lote, a mensagem identifica quantos registros foram criados. Use outra organização vazia para repetir.
4. Provisione separadamente as contas do Authentication e os documentos de membros. O backup operacional contém os registros de negócio. Publique regras e índices do repositório e configure um build apontando para o projeto e a empresa de recuperação. Verifique uma compra, seus lotes, uma OS e o relatório antes de liberar o acesso.
5. A restauração também aceita `FIRESTORE_EMULATOR_HOST=127.0.0.1:8180` em ensaio local. O ensaio desta entrega exportou dados pela interface, restaurou em outra organização do emulador e comparou os campos com a origem, incluindo timestamps e vínculos.

Monitore as cotas do Firebase semanalmente nos primeiros 90 dias. Combine com o gerente a frequência de backup e o prazo de recuperação. Execute novamente o ensaio a cada mudança de modelo de dados.
