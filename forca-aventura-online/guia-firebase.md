# 🔥 Guia: Configurando o Firebase para o Forca Aventura Online

Tempo estimado: 15 minutos. Tudo pode ser feito pelo navegador do celular.
O plano gratuito do Firebase (Spark) é mais que suficiente para este jogo.

---

## Passo 1 — Criar o projeto

1. Acesse **https://console.firebase.google.com** e entre com sua conta Google.
2. Toque em **"Criar um projeto"** (ou "Adicionar projeto").
3. Nome do projeto: `forca-aventura` (ou o que preferir).
4. Pode **desativar o Google Analytics** (não precisamos dele). Conclua a criação.

## Passo 2 — Criar o Realtime Database

1. No menu lateral do projeto, vá em **Criação → Realtime Database**.
2. Toque em **"Criar banco de dados"**.
3. Local: escolha **United States (us-central1)** — funciona bem para o Brasil.
4. Regras de segurança: escolha **"Iniciar no modo de teste"**.
   - ⚠️ O modo de teste deixa o banco aberto por 30 dias. Serve para
     desenvolver e brincar com amigos. Antes de divulgar o jogo
     publicamente, veja o Passo 5.

## Passo 3 — Registrar o app da Web e copiar a configuração

1. Na página inicial do projeto, toque no ícone **`</>`** (Web).
2. Apelido do app: `forca-aventura`. NÃO marque "Firebase Hosting" por enquanto.
3. Toque em "Registrar app". Vai aparecer um bloco de código com algo assim:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "forca-aventura.firebaseapp.com",
  databaseURL: "https://forca-aventura-default-rtdb.firebaseio.com",
  projectId: "forca-aventura",
  storageBucket: "forca-aventura.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
```

4. **Copie só os valores** (os textos entre aspas).

> 💡 Se o campo `databaseURL` não aparecer, vá no Realtime Database e copie
> a URL que aparece no topo (algo como
> `https://SEU-PROJETO-default-rtdb.firebaseio.com`).

## Passo 4 — Colar no jogo

1. Abra o arquivo **forca-aventura-online.html** no editor do Pydroid 3
   (ou em qualquer editor de texto).
2. Logo no início do `<script>`, encontre o bloco com os `"COLE_AQUI"`.
3. Substitua cada `COLE_AQUI` pelo valor correspondente do seu projeto.
4. Salve. Pronto!

**Para testar:** abra o arquivo em duas abas do navegador (ou você no
celular + um amigo em outro aparelho, com o jogo hospedado). Crie a sala
numa aba, entre com o código na outra.

> ⚠️ Para amigos jogarem de outros lugares, o arquivo precisa estar
> hospedado online (GitHub Pages, por exemplo) — o Firebase cuida da
> comunicação, mas cada um precisa conseguir ABRIR o jogo.

## Passo 5 — Segurança (antes de divulgar publicamente)

No Realtime Database → aba **Regras**, substitua por algo assim:

```json
{
  "rules": {
    "salas": {
      "$codigo": {
        ".read": true,
        ".write": true,
        ".validate": "newData.hasChildren() || newData.val() == null"
      }
    },
    "$outro": { ".read": false, ".write": false }
  }
}
```

Isso limita leitura/escrita apenas ao ramo `salas`. Para um jogo casual
entre amigos é um bom começo. Depois podemos evoluir com Firebase
Authentication anônima.

## Limites do plano gratuito (Spark)

- 100 conexões simultâneas — ou seja, ~100 pessoas jogando ao mesmo tempo
- 1 GB de armazenamento e 10 GB de download/mês
- Para um jogo de palavras, isso rende MUITO. Cada partida usa poucos KB.

## Dica de limpeza

Salas antigas ficam gravadas no banco. De vez em quando, abra o
Realtime Database no console e apague o nó `salas` inteiro — os jogos
ativos criam salas novas na hora, sem problema.

---

Boa aventura! 🎒
