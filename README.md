# Pátio · Gestão de garagem

Aplicativo web em português para caminhões e carretas, compras, estoque por lote e ordens de serviço. O GitHub Pages serve o front-end estático. O Firebase Authentication identifica a pessoa, e o Firestore Standard armazena os dados de cada empresa. Também é possível publicar o mesmo build no Firebase Hosting.

## Primeira implantação

1. Descompacte o projeto e envie **o conteúdo da pasta do projeto** para a raiz de um repositório GitHub na branch `main`. Inclua `.github/workflows/deploy.yml`, `.gitignore` e `package-lock.json`. O workflow espera `package.json` na raiz. No GitHub, em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
2. No console do Firebase, crie ou selecione o projeto no **Spark**. Em **Authentication → Sign-in method**, habilite **E-mail/senha**. Em **Firestore Database**, crie o banco **(default)** na edição **Standard**, modo de produção. Escolha conscientemente a região. Em **Configurações do projeto → Seus aplicativos**, registre um aplicativo **Web** e copie os valores da configuração do SDK.
3. Em **Authentication → Users**, crie a primeira conta com e-mail e senha. Copie o **UID**. Em **Firestore → Dados**, crie o documento `organizations/garagem` com um campo `name` do tipo string. Dentro dele, crie a subcoleção `members` e um documento cujo **ID seja o UID exato**. Adicione `active` do tipo **boolean**, valor **true**, e `role` do tipo **string**, valor **admin**. Repita para cada pessoa com o papel apropriado. Para revogar o acesso, altere `active` para false e desative a conta no Authentication.
4. Publique as regras e os índices **antes do primeiro acesso**. Na raiz do projeto, com Node 22 e acesso administrativo ao projeto escolhido, execute os comandos abaixo, substituindo `ID_DO_PROJETO`. Aguarde os índices ficarem prontos no console.

   ```bash
   npx --yes firebase-tools@14.26.0 login
   npx --yes firebase-tools@14.26.0 deploy --only firestore:rules,firestore:indexes --project ID_DO_PROJETO
   ```

5. Em **GitHub → Settings → Secrets and variables → Actions → Variables**, crie as quatro **Repository variables** da tabela. Os valores do app Web identificam o projeto. As regras publicadas controlam o acesso aos documentos. Mantenha credenciais de service account, tokens e senhas fora do repositório.

   | Variável                   | Valor                                             |
   | -------------------------- | ------------------------------------------------- |
   | `VITE_FIREBASE_API_KEY`    | Campo `apiKey` do app Web                         |
   | `VITE_FIREBASE_PROJECT_ID` | Campo `projectId`                                 |
   | `VITE_FIREBASE_APP_ID`     | Campo `appId`                                     |
   | `VITE_ORG_ID`              | ID do documento da empresa, por exemplo `garagem` |

6. Em **Firebase → Authentication → Settings → Authorized domains**, adicione `SEU-USUARIO.github.io` ou o domínio personalizado. No GitHub, abra **Actions → Publicar Pátio → Run workflow**. O fluxo também roda a cada push na `main`. A pipeline instala as versões travadas, testa as regras no emulador, compila o TypeScript e publica `dist/`. Encontre o endereço final em **Settings → Pages**. Entre com o e-mail provisionado. Rotas como `/#/frota` também aceitam atualização do navegador.

## Executar localmente ou publicar no Firebase Hosting

Instale Node 22. Copie `.env.example` para `.env.local` e preencha os mesmos quatro valores. Para autenticação local, adicione `localhost` aos domínios autorizados no Authentication.

```bash
npm ci
npm test
npm run dev
```

Para publicar no Hosting use a configuração local do Firebase Web no momento do build:

```bash
npm run build
npx --yes firebase-tools@14.26.0 deploy --only firestore:rules,firestore:indexes,hosting --project ID_DO_PROJETO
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
