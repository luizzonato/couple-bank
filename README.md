# Couple Bank

Controle financeiro **para o casal**: o que entra, o que sai e quanto sobra em cada mês. Cada pessoa entra com a própria conta Google, e o app mostra a visão individual ou a do casal.

Este repositório é um **modelo (template)**: você cria a sua própria cópia, publica na sua conta gratuita da Cloudflare e os dados ficam só com você. Ninguém mais tem acesso a eles, nem quem criou o modelo.

## O que o app faz

- **Resumo do mês:** renda, comprometido e sobra, com meta de uso da renda.
- **Meu × Casal:** veja só a sua parte ou tudo junto.
- **Contas divididas:** um lançamento só, com a parte de cada um (50/50 ou qualquer divisão).
- **Lançamentos privados:** o "dono" pode esconder itens da outra pessoa.
- **Pago e recebido** por mês, com comemoração ao quitar tudo.
- **Parcelas e contas fixas** que se repetem nos meses seguintes. Planeje à frente.
- **Análises:** ritmo do mês, próximos 12 meses, proporção justa entre os dois e peso dos custos fixos.
- **Funciona como app:** instala no iPhone (Safari) e no Android (site ou APK gerado automaticamente).

## Quanto custa

Nada, no uso normal de um casal. Usa só planos gratuitos: **Cloudflare** (Workers + D1), **Firebase Authentication** (plano Spark) e **GitHub Actions**.

## Como publicar a sua cópia (uns 25 minutos)

Você vai precisar de uma conta no **GitHub**, uma na **Cloudflare** e uma no **Firebase** (a do Google que você já tem).

### 1) Criar a sua cópia
Clique em **Use this template → Create a new repository**. Pode deixar **privado**. Esta será a sua cópia.

### 2) Firebase (login com Google)
1. Em <https://console.firebase.google.com> → **Adicionar projeto** (pode desligar o Analytics).
2. **Authentication → Método de login → Google → Ativar**. Escolha um e-mail de suporte e salve.
3. **Configurações do projeto → Seus apps → Web (`</>`)**: registre um app. Anote os valores de `apiKey`, `authDomain` e `projectId`.

### 3) Cloudflare
1. Crie a conta gratuita em <https://dash.cloudflare.com/sign-up>. No primeiro acesso, aceite o subdomínio `workers.dev`.
2. **Profile → API Tokens → Create Token** → modelo **Edit Cloudflare Workers**. Antes de salvar, adicione a permissão **Account → D1 → Edit**. Copie o token.
3. Copie também o **Account ID** (em *Workers & Pages*, barra lateral).

> Confira o nome da conta no canto do painel: o token e o Account ID precisam ser **da mesma conta**.

### 4) Segredos e variáveis no GitHub
Na sua cópia: **Settings → Secrets and variables → Actions**.

Na aba **Secrets** (privados):
| Nome | Valor |
|---|---|
| `CLOUDFLARE_API_TOKEN` | o token do passo 3 |
| `CLOUDFLARE_ACCOUNT_ID` | o Account ID |
| `ALLOWED_EMAILS` | os e-mails Google autorizados, separados por vírgula. O **primeiro** é o "dono" (único que pode marcar lançamentos como privados) |
| `VAPID_PUBLIC_KEY` e `VAPID_PRIVATE_KEY` (opcionais) | par de chaves dos **avisos no celular** (8h, contas atrasadas ou vencendo em até 3 dias). Gere com o comando abaixo; sem elas o app funciona normal, só sem avisos. Troque também o `VAPID_SUBJECT` em `wrangler.jsonc` pelo endereço do seu app |

Na aba **Variables** (não são segredo):
| Nome | Valor |
|---|---|
| `FIREBASE_API_KEY` | `apiKey` do passo 2 |
| `FIREBASE_AUTH_DOMAIN` | `authDomain` do passo 2 |
| `FIREBASE_PROJECT_ID` | `projectId` do passo 2 |

### 4b) Chave fixa do APK (opcional, recomendado se for usar o APK)
Sem isso, cada publicação gera uma chave nova e o APK instalado mostra a barra de endereço até você reinstalar. Com a chave fixa isso não acontece. Gere **uma vez**, no seu computador (precisa do Java):

```bash
keytool -genkeypair -alias couplebank -keyalg RSA -keysize 2048 -validity 10000 \
  -keystore chave.jks -storepass SUA_SENHA -keypass SUA_SENHA -dname "CN=Couple Bank, O=Casal, C=BR"
base64 -w0 chave.jks      # copie a saída
```
Cadastre dois **Secrets**: `KEYSTORE_B64` (a saída do `base64`) e `KEYSTORE_PASSWORD` (a sua senha). **Nunca** coloque o arquivo `chave.jks` no repositório.

### 5) Publicar
**Actions → "Couple Bank - publicar e gerar APK" → Run workflow.** Leva uns 2 a 5 minutos.
No fim, o **endereço do app** aparece no *Resumo* da execução, e o **APK** em *Artifacts*.

Para atualizações só do site (sem montar o APK, bem mais rápido), rode o fluxo desmarcando **"Gerar também o APK"**. Isso exige a chave fixa do passo 4b.

### 6) Liberar o login (obrigatório, só uma vez)
No Firebase: **Authentication → Settings → Authorized domains → Add domain** e adicione o endereço do app, **sem** `https://` (por exemplo `couple-bank.seu-usuario.workers.dev`). Sem isso o Google recusa o login.

### 7) Instalar
- **iPhone:** abra o endereço no **Safari** → Compartilhar → **Adicionar à Tela de Início**. Entre com o Google dentro do ícone criado.
- **Android:** use o site do mesmo jeito, ou instale o APK (permitir "fontes desconhecidas"). A cada execução o APK muda de chave: desinstale o antigo antes de instalar o novo.

## Personalizar

Edite **`public/app.config.js`**:
- **Nome do app** na capa e no título.
- **Capa com arte própria:** coloque as imagens em `public/img/` e informe em `cover`. Sem isso, o app usa uma capa em degradê com o nome.
- **Marca do menu** com imagens próprias em `brand`. Sem isso, usa a inicial e o primeiro nome de cada pessoa.

Outros pontos:
- **Ícones:** troque os arquivos de `public/icons/` (192, 512, maskable 512, apple-touch 180) e `android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`.
- **Nome do ícone no celular:** `public/manifest.webmanifest` e `android/app/src/main/res/values/app.xml`.
- **Identificador do app Android:** `app.couplebank.casal` em `android/app/build.gradle` e em `.github/workflows/publicar.yml`.

## Atualizar o app depois

Cada mudança no código vai ao ar rodando o fluxo de novo. O iPhone e o site pegam a versão nova na próxima abertura. Mudanças no banco (pasta `migrations/`) são aplicadas sozinhas, sem perder dados. O APK só precisa ser reinstalado se mudar o nome, o ícone ou o endereço.

## Testar no computador

```bash
npm install
npm run migrate:local
# crie .dev.vars (não vai para o Git):
#   FIREBASE_PROJECT_ID=seu-projeto
#   ALLOWED_EMAILS=voce@gmail.com,par@gmail.com
# e preencha public/firebase-config.js com os dados do Firebase
npm run dev      # http://localhost:8787
npm test
```

## Segurança e privacidade

- O login é só pelo Google. O servidor confere a assinatura do token do Firebase, o projeto e o e-mail na lista `ALLOWED_EMAILS`. Qualquer outra conta é recusada.
- Os dados ficam no **seu** banco D1 da Cloudflare. Nada é enviado para o autor deste modelo.
- Sessões duram 30 dias, em cookie `HttpOnly`. O botão **Sair** (no Perfil) encerra a sessão.
- O que é "privado" é escondido pelo servidor, não só pela tela.
- Cada casal deve ter a **sua própria instalação**. Não use uma única instalação para várias famílias.
- O repositório é de código: **não** coloque tokens nem e-mails reais nele. Use sempre os *Secrets*.

## Estrutura

```
public/        telas do app (HTML, CSS, JS) e ícones
src/worker.js  API (Cloudflare Workers + D1)
migrations/    tabelas do banco
android/       projeto do APK (Trusted Web Activity)
test/          testes das regras de cálculo e do login
.github/       fluxo que publica o app e gera o APK
```

## Licença

MIT. Veja o arquivo `LICENSE`.

## Avisos no celular (opcional)

Gere o par de chaves **uma vez** e guarde nos Secrets do GitHub (a privada nunca vai para o código):

```bash
node -e "const c=require('node:crypto');c.webcrypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign']).then(async k=>{const j=await c.webcrypto.subtle.exportKey('jwk',k.privateKey);const pub=Buffer.concat([Buffer.from([4]),Buffer.from(j.x,'base64url'),Buffer.from(j.y,'base64url')]).toString('base64url');console.log('VAPID_PUBLIC_KEY='+pub);console.log('VAPID_PRIVATE_KEY='+j.d)})"
```

Copie cada valor para um Secret com o mesmo nome (Settings > Secrets and variables > Actions) e rode o fluxo de publicação. Depois, em **Perfil > Avisos no celular**, cada pessoa liga o interruptor no próprio aparelho. No iPhone só funciona com o app instalado na Tela de Início (iOS 16.4 ou mais novo). O aviso leva só a quantidade de contas, sem nomes nem valores.

## Login no Safari / iPhone (se ficar em loop)

O Safari bloqueia o login do Google quando o Firebase fica num endereço diferente do app. Se acontecer, faça o login passar pelo próprio endereço do app (o Worker já repassa `/__/auth/*` ao Firebase):

1. No GitHub, na variável `FIREBASE_AUTH_DOMAIN`, troque pelo endereço do seu app **sem** `https://` (por exemplo `couple-bank.seu-usuario.workers.dev`).
2. No **Google Cloud Console** (projeto do Firebase) › APIs e serviços › Credenciais › **Web client (auto created by Google Service)**, adicione:
   - em *Origens JavaScript autorizadas*: `https://SEU-ENDERECO`
   - em *URIs de redirecionamento autorizados*: `https://SEU-ENDERECO/__/auth/handler`
3. Salve (pode levar de 5 minutos a algumas horas) e rode o fluxo de publicação de novo.
