# Pátio · Gestão de garagem

Aplicativo web em português para caminhões e carretas, compras, estoque por lote e ordens de serviço. O GitHub Pages serve o front-end estático. O Firebase Authentication identifica a pessoa, e o Firestore Standard armazena os dados de cada empresa. Também é possível publicar o mesmo build no Firebase Hosting.

## Primeira implantação

1. Descompacte o projeto e envie **o conteúdo da pasta do projeto** para a raiz de um repositório GitHub na branch `main`. Inclua `.env`, `.github/workflows/deploy.yml`, `.gitignore` e `package-lock.json`. O workflow espera `package.json` na raiz. No GitHub, em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
2. No console do Firebase, selecione o projeto `garagem-57fb0` no **Spark**. Em **Authentication → Sign-in method**, habilite **E-mail/senha** em **Authentication → Sign-in method**. O app oferece login e criação de conta por e-mail e senha. Em **Firestore Database**, crie o banco **(default)** na edição **Standard**, modo de produção. Escolha conscientemente a região.
3. Crie o primeiro administrador pelo console do Firebase. Em **Authentication → Users**, crie uma conta com e-mail e senha. Copie o UID. Em **Firestore → Dados**, crie `organizations/garagem` e, dentro dela, a subcoleção `members`. Crie um documento com o UID como ID e os campos `email` (e-mail em minúsculas), `active` (booleano `true`) e `role` (string `admin`). Esse vínculo inicial é necessário para estabelecer o administrador. Depois disso, qualquer conta criada no app pode confirmar o e-mail e entrar automaticamente com perfil inicial `mecanico`; não precisa de convite nem de UID manual. Em **Configurações → Acesso por e-mail**, o administrador pode convidar alguém para atribuir outro perfil. Para retirar acesso de membro existente, defina `active: false` em `members/{UID}`.
4. Publique as regras e os índices **antes do primeiro acesso**. Na raiz do projeto, com Node 22 e acesso administrativo ao projeto escolhido, execute os comandos abaixo. Aguarde os índices ficarem prontos no console.

   ```bash
   npx --yes firebase-tools@14.26.0 login
   npx --yes firebase-tools@14.26.0 deploy --only firestore:rules,firestore:indexes --project garagem-57fb0
   ```

5. Em **Firebase → Authentication → Settings → Authorized domains**, adicione `leonardoestevesmartinsca-max.github.io` e qualquer domínio personalizado usado. No GitHub, abra **Actions → Publicar Pátio → Run workflow**. O fluxo também roda a cada push na `main`. A pipeline instala as versões travadas, testa as regras no emulador, compila o TypeScript e publica `dist/`. Encontre o endereço final em **Settings → Pages**. Entre com e-mail e senha ou crie uma conta pela tela de acesso. A pessoa confirma o endereço uma vez; o app cria o perfil automaticamente, sem pedir UID. Atualize as regras do Firestore com `firestore.rules` para permitir esse provisionamento. Rotas como `/#/frota` também aceitam atualização do navegador.

## Executar localmente ou publicar no Firebase Hosting

Instale Node 22. A configuração pública já está no arquivo `.env`, inclusive para o build no GitHub Actions. Para autenticação local, adicione `localhost` aos domínios autorizados no Authentication.

```bash
npm ci
npm test
npm run dev
```

Para publicar no Hosting use a configuração local do Firebase Web no momento do build:

```bash
npm run build
npx --yes firebase-tools@14.26.0 deploy --only firestore:rules,firestore:indexes,hosting --project garagem-57fb0
```

O terminal informa a URL HTTPS final. Confira esse domínio em Authentication. Para GitHub Pages de empresa, avalie a política de uso do serviço antes da implantação. O Hosting é uma opção de hospedagem do mesmo aplicativo.

## Operação e verificação

Consulte o [manual do operador](docs/operacao.md) para o fluxo completo, indicadores e recuperação. O [ensaio de homologação](docs/homologacao.md) descreve os cenários reproduzíveis, o volume e os resultados locais. O aceite operacional cabe ao gerente da garagem. Antes de inserir registros reais, faça uma compra, receba parcialmente, aplique em uma OS, conclua e reconcilie a ficha, o estoque e o relatório em uma empresa de teste.

A solução usa transações online para movimentações, guarda valores em centavos e preserva vínculos de origem. A versão trabalha com quantidades inteiras por unidade cadastrada. Escolha unidades compatíveis com a precisão necessária, por exemplo mililitros para consumo fracionado de óleo.

## Escopo desta versão

O pedido reúne várias linhas e cada linha recebe entregas independentes. Pagamentos podem apontar para uma linha da compra ou uma OS. O custo do lote usa o preço unitário negociado. Frete e desconto compõem o total líquido do pedido. Essa política de custeio deve ser confirmada pela empresa. Os perfis, fases de execução e regras de estorno estão descritos no manual.

O estoque admite reservas por OS, liberações e ajustes justificados. O financeiro registra reembolsos e a equipe pode abrir e encerrar reclamações de garantia. Correções de períodos encerrados e alterações retroativas de odômetro continuam pendentes. Anexos digitais ficam fora do escopo Spark. As listagens trazem conjuntos paginados do Firestore para pesquisa local. O painel limita por período as leituras de OS encerradas, pagamentos e movimentos e lê cadastros, pedidos e lotes para conferir estoque e pendências. O consumo real depende do histórico, do número de usuários e das atualizações. Acompanhe o painel de uso do Firestore durante a implantação. Alertas aparecem ao consultar o sistema.

## Verificação técnica

A suíte de regras exige Java 21 e Node 22. Use o comando do ensaio de homologação. Para usar a interface contra emuladores, inicie Auth e Firestore com `npx --yes firebase-tools@14.26.0 emulators:start --only auth,firestore --project demo-patio`. Em `.env.local`, configure `VITE_FIREBASE_PROJECT_ID=demo-patio`, `VITE_FIREBASE_API_KEY=demo`, `VITE_FIREBASE_APP_ID=demo`, o ID de empresa e `VITE_USE_EMULATORS=true`. Provisione a conta e o vínculo também nos emuladores. O modo emulado do navegador é restrito ao servidor de desenvolvimento.

## Atualizações com registros existentes

O app mantém uma versão de migração por empresa em `settings/schemaMigration`. Ao entrar, um administrador executa automaticamente as etapas pendentes. As etapas devem ser idempotentes: conferem o estado atual do documento antes de gravar e não alteram valores financeiros por inferência. A versão 1 marca contas antigas sem forma de pagamento como **Não informado**, preservando valor, vencimento, parcelas e situação de pagamento. Outros perfis continuam usando o app enquanto a migração roda.

Para futuras alterações no formato dos dados, adicione uma nova etapa em `migrateExistingRecords()` em `src/data.ts`, aumente `schemaVersion` e atualize as regras do Firestore quando necessário. Publique as regras antes do novo app. A compatibilidade de leitura deve continuar tratando campos opcionais de registros anteriores. Uma atualização do código por si só não pode deduzir informações que nunca foram registradas.

## Peças na abertura da OS

Na nova OS, use **+ Peça do estoque** ou **+ Peça da oficina** para incluir até dez linhas. Informe a quantidade em cada linha. Peças do estoque são baixadas do lote escolhido; peças da oficina compõem uma cobrança detalhada junto com a mão de obra, com as parcelas e o vencimento informados na OS. Se a conexão falhar durante a criação das parcelas, um administrador ou gerente retoma as contas pendentes ao acessar o app. Publique as regras do Firestore junto com esta versão.

## Garantias informadas na OS

As datas `partWarranty` e `laborWarranty` registradas na OS aparecem automaticamente na aba Garantias, inclusive em ordens antigas. O app evita duplicar uma garantia já cadastrada para a mesma OS e cobertura. Ao entrar, um administrador ou gerente materializa os registros pendentes no Firestore; uma reclamação também materializa a garantia antes de ser aberta. Não é necessário alterar as regras atuais do Firestore para este ajuste.
