# WhatsApp Cloud API - Tipos de Mensagem

Scope and snapshot: examples target an older Graph API version (v21.0), not the current
Meta contract. Verify supported versions, pricing, messaging/throughput limits, template
rules and eligibility in official Meta documentation and the actual account before use.
Sending requires user-authorized scope: confirm exact recipient/content and applicable
consent/service window. Never log tokens, personal message bodies or full API errors.

All types go to one endpoint: `POST https://graph.facebook.com/v21.0/{PHONE_NUMBER_ID}/messages`
with `Authorization: Bearer {WHATSAPP_TOKEN}` (env vars `WHATSAPP_TOKEN`, `PHONE_NUMBER_ID`).
Success returns `contacts: [{input, wa_id}]` and `messages: [{id: "wamid..."}]`. Node.js/TypeScript
(axios) and Python (httpx async) senders for every type are in
`references/message-types-code.md` (see Detail Files).

## 1. Texto (text)

```json
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "5511999999999",
  "type": "text",
  "text": { "preview_url": true, "body": "Confira nosso site: https://exemplo.com.br" }
}
```

- `body` ate 4096 caracteres. `preview_url: true` so gera pre-visualizacao se o corpo
  contiver uma URL valida.
- Formatacao: `*negrito*`, `_italico_`, `~tachado~`, `` `monoespaco` ``.

## 2. Template

Templates sao pre-aprovados no Meta Business Manager e obrigatorios para iniciar
conversas fora da janela de 24h. `language.code` deve corresponder exatamente ao idioma
aprovado (ex: `pt_BR`). Componentes: `header`, `body`, `button`.

Com variaveis no corpo (parametros na ordem das variaveis do template):

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "template",
  "template": {
    "name": "pedido_confirmado",
    "language": { "code": "pt_BR" },
    "components": [
      { "type": "body", "parameters": [
        { "type": "text", "text": "Renato" },
        { "type": "text", "text": "#12345" }
      ] }
    ]
  }
}
```

Cabecalho de midia: componente `header` com parametro
`{ "type": "image", "image": { "link": "https://exemplo.com/banner.jpg" } }`
(tambem `document`/`video`), seguido do componente `body` como acima.

Botoes: um componente `button` por botao, com `sub_type` e `index` ("0", "1", ...) na
ordem do template, apos o componente `body`:

```json
[
  { "type": "button", "sub_type": "quick_reply", "index": "0",
    "parameters": [{ "type": "payload", "payload": "SIM_CONFIRMAR" }] },
  { "type": "button", "sub_type": "url", "index": "1",
    "parameters": [{ "type": "text", "text": "12345" }] }
]
```

O `payload` do quick_reply volta no webhook quando clicado. O parametro do botao `url`
e concatenado como sufixo dinamico ao final da URL base definida no template. Limite:
3 botoes quick_reply ou 2 botoes CTA por template.

## 3. Midia (imagem, documento, video, audio)

Todos aceitam `link` (URL publica, sem autenticacao) ou `id` (media ID de upload previo
para a API de midia) no lugar um do outro. `caption` opcional ate 1024 caracteres, exceto
audio, que nao suporta caption.

- **Imagem** (`type: "image"`, objeto `image`): JPEG/PNG, max 5 MB.
  `{ "link": "https://exemplo.com/foto.jpg", "caption": "Foto do produto" }`
  ou `{ "id": "1234567890", "caption": "Foto do produto" }`
- **Documento** (`type: "document"`, objeto `document`): PDF, DOC, DOCX, XLS, XLSX, PPT,
  PPTX, TXT e outros, max 100 MB. `filename` e o nome exibido para download no aparelho
  do destinatario.
  `{ "link": "https://exemplo.com/relatorio.pdf", "caption": "Relatorio mensal", "filename": "relatorio-janeiro-2026.pdf" }`
- **Video** (`type: "video"`, objeto `video`): MP4/3GPP, somente codecs H.264 e AAC,
  max 16 MB. `{ "link": "https://exemplo.com/demo.mp4", "caption": "Demonstracao" }`
- **Audio** (`type: "audio"`, objeto `audio`): OGG (codec OPUS), MP3, AMR, AAC, M4A,
  max 16 MB, sem caption. `.ogg` com OPUS e reproduzido como mensagem de voz (icone de
  microfone). `{ "link": "https://exemplo.com/audio.ogg" }`

## 4. Botoes interativos (interactive button)

Ate 3 botoes de resposta rapida; ao tocar, a resposta e enviada como texto e o `id` do
botao volta no webhook.

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "interactive",
  "interactive": {
    "type": "button",
    "header": { "type": "text", "text": "Confirmacao de Pedido" },
    "body": { "text": "Seu pedido #12345 esta pronto. Deseja confirmar a entrega?" },
    "footer": { "text": "Responda em ate 24h" },
    "action": { "buttons": [
      { "type": "reply", "reply": { "id": "btn_confirmar", "title": "Confirmar" } },
      { "type": "reply", "reply": { "id": "btn_reagendar", "title": "Reagendar" } },
      { "type": "reply", "reply": { "id": "btn_cancelar", "title": "Cancelar" } }
    ] }
  }
}
```

- Titulo do botao ate 20 caracteres; `id` ate 256 caracteres.
- `body` obrigatorio; `header` e `footer` opcionais. O header tambem pode ser
  `image`, `video` ou `document`.

## 5. Lista interativa (interactive list)

Menu com secoes e opcoes selecionaveis (catalogos, menus de atendimento, horarios).

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "interactive",
  "interactive": {
    "type": "list",
    "header": { "type": "text", "text": "Cardapio do Dia" },
    "body": { "text": "Escolha uma opcao do nosso cardapio:" },
    "footer": { "text": "Entrega em ate 40min" },
    "action": {
      "button": "Ver opcoes",
      "sections": [
        { "title": "Pratos Principais", "rows": [
          { "id": "prato_1", "title": "Frango Grelhado", "description": "Com arroz e salada - R$32" },
          { "id": "prato_2", "title": "Peixe Assado", "description": "Com pure e legumes - R$38" }
        ] },
        { "title": "Bebidas", "rows": [
          { "id": "bebida_1", "title": "Suco Natural", "description": "Laranja, limao ou maracuja - R$8" },
          { "id": "bebida_2", "title": "Agua Mineral", "description": "Com ou sem gas - R$5" }
        ] }
      ]
    }
  }
}
```

- Max 10 secoes e 10 opcoes (rows) no total entre todas as secoes.
- Titulo da row ate 24 caracteres; `description` opcional ate 72; `action.button` ate 20.
- Header de lista so suporta tipo `text` (sem midia).

## 6. Localizacao (location)

`latitude`/`longitude` obrigatorios; `name`/`address` opcionais mas recomendados.
Exibida com mapa integrado no WhatsApp.

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "location",
  "location": {
    "latitude": -23.5505,
    "longitude": -46.6333,
    "name": "Loja Centro SP",
    "address": "Av. Paulista, 1000 - Bela Vista, Sao Paulo - SP"
  }
}
```

## 7. Contato (contacts)

Cartao de contato (vCard) que o destinatario pode salvar na agenda. Pode enviar varios
contatos no array `contacts`. `name.formatted_name` e obrigatorio; `wa_id` no telefone
permite iniciar conversa direto com o contato. Campos suportados: `addresses`,
`birthday`, `emails`, `name`, `org`, `phones`, `urls`. Tipos de telefone: `CELL`,
`MAIN`, `IPHONE`, `HOME`, `WORK`.

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "contacts",
  "contacts": [{
    "name": { "formatted_name": "Suporte TechCo", "first_name": "Suporte", "last_name": "TechCo" },
    "phones": [{ "phone": "+5511988887777", "type": "WORK", "wa_id": "5511988887777" }],
    "emails": [{ "email": "suporte@techco.com.br", "type": "WORK" }],
    "org": { "company": "TechCo Solucoes" },
    "urls": [{ "url": "https://techco.com.br", "type": "WORK" }]
  }]
}
```

## 8. Reacao (reaction)

Reage a uma mensagem existente; `emoji` vazio remove a reacao. Um emoji por remetente
por mensagem; qualquer emoji Unicode.

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "type": "reaction",
  "reaction": { "message_id": "wamid.HBgLNTUxMTk5OTk5OTk5FQ...", "emoji": "👍" }
}
```

## 9. Resposta com contexto (reply / context)

Adicionar `context.message_id` (ID obtido via webhook) a qualquer tipo de mensagem —
texto, imagem, video, documento, interativos etc. — faz a original aparecer como
citacao visual no chat do destinatario.

```json
{
  "messaging_product": "whatsapp",
  "to": "5511999999999",
  "context": { "message_id": "wamid.HBgLNTUxMTk5OTk5OTk5FQ..." },
  "type": "text",
  "text": { "body": "Obrigado pela sua mensagem! Vamos verificar e retornar em breve." }
}
```

## 10. Marcar como lido (mark as read)

Nao e um tipo de mensagem: e uma acao (`status: "read"`) no mesmo endpoint, que exibe as
marcas azuis no aparelho do remetente e dispara um breve indicador de "digitando".
Resposta: `{ "success": true }`. O `message_id` deve ser de mensagem recebida (nao
enviada); chamar mais de uma vez e idempotente. Recomendado ao processar mensagens no
webhook.

```json
{
  "messaging_product": "whatsapp",
  "status": "read",
  "message_id": "wamid.HBgLNTUxMTk5OTk5OTk5FQ..."
}
```

## Referencia rapida - limites e formatos

| Tipo          | Tamanho Max | Formatos                          | Caption |
|---------------|-------------|-----------------------------------|---------|
| Texto         | 4096 chars  | -                                 | -       |
| Imagem        | 5 MB        | JPEG, PNG                         | 1024 ch |
| Documento     | 100 MB      | PDF, DOC, XLS, PPT, TXT, etc.    | 1024 ch |
| Video         | 16 MB       | MP4, 3GPP (H.264 + AAC)          | 1024 ch |
| Audio         | 16 MB       | OGG/OPUS, MP3, AMR, AAC, M4A     | N/A     |
| Sticker       | 100 KB (s) / 500 KB (a) | WEBP                 | N/A     |

| Interativo    | Limite                                              |
|---------------|-----------------------------------------------------|
| Botoes        | 3 botoes, titulo ate 20 chars                       |
| Lista         | 10 secoes, 10 rows total, titulo ate 24 chars       |
| Reacao        | 1 emoji por remetente por mensagem                  |

## Tratamento de erros comum

Estrutura padrao de erro:

```json
{
  "error": {
    "message": "(#131030) Recipient phone number not in allowed list",
    "type": "OAuthException",
    "code": 131030,
    "error_subcode": 2655007,
    "fbtrace_id": "AbCdEfGhIjKlMnOp"
  }
}
```

| Codigo  | Significado                                          |
|---------|------------------------------------------------------|
| 131030  | Numero do destinatario nao esta na lista permitida   |
| 131031  | Conta do remetente bloqueada                         |
| 131047  | Re-engagement message (mais de 24h sem janela)       |
| 131051  | Tipo de mensagem nao suportado                       |
| 131053  | Upload de midia falhou                               |
| 130429  | Limite de taxa (rate limit) excedido                 |
| 132000  | Quantidade de parametros do template nao confere     |
| 132015  | Template pausado/desativado                          |

Wrappers com tratamento de erro (Node.js e Python) estao em
`references/message-types-code.md`.

## Detail Files

- `~/workspace/custom-skills/whatsapp-cloud-api/references/message-types-code.md` —
  Node.js/TypeScript (axios) and Python (httpx async) senders for every message type
  above, plus the error-handling wrappers; open with `muse.read` when writing sending
  code in either language.
