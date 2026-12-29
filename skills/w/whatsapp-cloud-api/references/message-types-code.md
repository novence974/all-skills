# WhatsApp Cloud API — Exemplos de Código por Tipo de Mensagem

Detail file for `message-types.md`: Node.js/TypeScript (axios) and Python (httpx async)
senders for every message type. Payload shapes, limits and error codes live in
`message-types.md`; this file only shows how to send them. Examples target Graph API
v21.0 — verify the current supported version in official Meta documentation before use.
Never log tokens, personal message bodies or full API errors.

Every sender posts to `https://graph.facebook.com/v21.0/{PHONE_NUMBER_ID}/messages`
with `Authorization: Bearer {WHATSAPP_TOKEN}` and returns `messages[0].id`
(mark-as-read returns `success` instead): one generic sender per language, with a
payload builder per type.

## Node.js / TypeScript

```typescript
import axios, { AxiosError } from "axios";

const url = () =>
  `https://graph.facebook.com/v21.0/${process.env.PHONE_NUMBER_ID}/messages`;
const headers = () => ({
  Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
  "Content-Type": "application/json",
});

interface WhatsAppError {
  error: { message: string; type: string; code: number; error_subcode?: number; fbtrace_id: string };
}

async function sendWhatsAppRequest(payload: unknown): Promise<Record<string, any>> {
  try {
    const { data } = await axios.post(url(), payload, { headers: headers() });
    return data;
  } catch (err) {
    if (err instanceof AxiosError && err.response) {
      const waError = err.response.data as WhatsAppError;
      throw new Error(`WhatsApp API Error [${waError.error.code}]: ${waError.error.message}`);
    }
    throw err;
  }
}

const send = async (payload: unknown): Promise<string> =>
  (await sendWhatsAppRequest(payload)).messages[0].id;

type MediaSource = { link: string } | { id: string };
interface TemplateComponent {
  type: "header" | "body" | "button";
  sub_type?: "quick_reply" | "url";
  index?: string;
  parameters: Array<{
    type: "text" | "image" | "document" | "video" | "payload";
    text?: string; payload?: string; image?: { link: string };
  }>;
}
interface ContactInfo {
  name: { formatted_name: string; first_name?: string; last_name?: string };
  phones?: Array<{ phone: string; type?: "CELL" | "MAIN" | "IPHONE" | "HOME" | "WORK"; wa_id?: string }>;
  emails?: Array<{ email: string; type?: string }>;
  org?: { company: string };
  urls?: Array<{ url: string; type?: string }>;
}

export const sendTextMessage = (to: string, body: string, previewUrl = false) =>
  send({ messaging_product: "whatsapp", recipient_type: "individual", to,
         type: "text", text: { preview_url: previewUrl, body } });

export const sendTemplateMessage = (
  to: string, templateName: string, languageCode: string, components: TemplateComponent[]
) => send({ messaging_product: "whatsapp", to, type: "template",
            template: { name: templateName, language: { code: languageCode }, components } });

export const sendImageMessage = (to: string, source: MediaSource, caption?: string) =>
  send({ messaging_product: "whatsapp", to, type: "image", image: { ...source, caption } });

export const sendDocumentMessage = (to: string, source: MediaSource, filename: string, caption?: string) =>
  send({ messaging_product: "whatsapp", to, type: "document", document: { ...source, filename, caption } });

export const sendVideoMessage = (to: string, source: MediaSource, caption?: string) =>
  send({ messaging_product: "whatsapp", to, type: "video", video: { ...source, caption } });

export const sendAudioMessage = (to: string, source: MediaSource) =>
  send({ messaging_product: "whatsapp", to, type: "audio", audio: source });

export function sendButtonMessage(
  to: string, body: string, buttons: Array<{ id: string; title: string }>,
  header?: string, footer?: string
) {
  const interactive: Record<string, unknown> = {
    type: "button",
    body: { text: body },
    action: { buttons: buttons.map((b) => ({ type: "reply", reply: { id: b.id, title: b.title } })) },
  };
  if (header) interactive.header = { type: "text", text: header };
  if (footer) interactive.footer = { text: footer };
  return send({ messaging_product: "whatsapp", to, type: "interactive", interactive });
}

export function sendListMessage(
  to: string, body: string, buttonText: string,
  sections: Array<{ title: string; rows: Array<{ id: string; title: string; description?: string }> }>,
  header?: string, footer?: string
) {
  const interactive: Record<string, unknown> = {
    type: "list", body: { text: body }, action: { button: buttonText, sections },
  };
  if (header) interactive.header = { type: "text", text: header };
  if (footer) interactive.footer = { text: footer };
  return send({ messaging_product: "whatsapp", to, type: "interactive", interactive });
}

export const sendLocationMessage = (
  to: string, latitude: number, longitude: number, name?: string, address?: string
) => send({ messaging_product: "whatsapp", to, type: "location",
            location: { latitude, longitude, name, address } });

export const sendContactMessage = (to: string, contacts: ContactInfo[]) =>
  send({ messaging_product: "whatsapp", to, type: "contacts", contacts });

export const sendReaction = (to: string, messageId: string, emoji: string) =>
  send({ messaging_product: "whatsapp", to, type: "reaction",
         reaction: { message_id: messageId, emoji } });
export const removeReaction = (to: string, messageId: string) => sendReaction(to, messageId, "");

export const sendReplyMessage = (to: string, replyToMessageId: string, body: string) =>
  send({ messaging_product: "whatsapp", to, context: { message_id: replyToMessageId },
         type: "text", text: { body } });

// Adiciona contexto de resposta a qualquer payload de mensagem
export const sendWithContext = (basePayload: Record<string, unknown>, replyToMessageId: string) =>
  send({ ...basePayload, context: { message_id: replyToMessageId } });

export async function markAsRead(messageId: string): Promise<boolean> {
  const data = await sendWhatsAppRequest(
    { messaging_product: "whatsapp", status: "read", message_id: messageId });
  return data.success === true;
}
```

## Python (httpx async)

```python
import os
import httpx


class WhatsAppAPIError(Exception):
    def __init__(self, code: int, message: str, fbtrace_id: str):
        self.code = code
        self.fbtrace_id = fbtrace_id
        super().__init__(f"WhatsApp API Error [{code}]: {message}")


async def send_whatsapp_request(payload: dict) -> dict:
    url = f"https://graph.facebook.com/v21.0/{os.environ['PHONE_NUMBER_ID']}/messages"
    headers = {
        "Authorization": f"Bearer {os.environ['WHATSAPP_TOKEN']}",
        "Content-Type": "application/json",
    }
    async with httpx.AsyncClient() as client:
        response = await client.post(url, json=payload, headers=headers)
        if response.status_code != 200:
            error_data = response.json().get("error", {})
            raise WhatsAppAPIError(
                code=error_data.get("code", response.status_code),
                message=error_data.get("message", "Unknown error"),
                fbtrace_id=error_data.get("fbtrace_id", ""),
            )
        return response.json()


async def _send(payload: dict) -> str:
    return (await send_whatsapp_request(payload))["messages"][0]["id"]


async def send_text_message(to: str, body: str, preview_url: bool = False) -> str:
    return await _send({
        "messaging_product": "whatsapp", "recipient_type": "individual", "to": to,
        "type": "text", "text": {"preview_url": preview_url, "body": body},
    })


async def send_template_message(to: str, template_name: str, language_code: str,
                                components: list[dict]) -> str:
    return await _send({
        "messaging_product": "whatsapp", "to": to, "type": "template",
        "template": {"name": template_name, "language": {"code": language_code},
                     "components": components},
    })


async def send_image_message(to: str, source: dict, caption: str | None = None) -> str:
    # source: {"link": "..."} ou {"id": "..."}
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "image",
                        "image": {**source, **({"caption": caption} if caption else {})}})


async def send_document_message(to: str, source: dict, filename: str,
                                caption: str | None = None) -> str:
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "document",
                        "document": {**source, "filename": filename,
                                     **({"caption": caption} if caption else {})}})


async def send_video_message(to: str, source: dict, caption: str | None = None) -> str:
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "video",
                        "video": {**source, **({"caption": caption} if caption else {})}})


async def send_audio_message(to: str, source: dict) -> str:
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "audio",
                        "audio": source})


async def send_button_message(to: str, body: str, buttons: list[dict],
                              header: str | None = None, footer: str | None = None) -> str:
    # buttons: [{"id": "btn_1", "title": "Opcao 1"}, ...]
    interactive: dict = {
        "type": "button",
        "body": {"text": body},
        "action": {"buttons": [
            {"type": "reply", "reply": {"id": b["id"], "title": b["title"]}} for b in buttons
        ]},
    }
    if header:
        interactive["header"] = {"type": "text", "text": header}
    if footer:
        interactive["footer"] = {"text": footer}
    return await _send({"messaging_product": "whatsapp", "to": to,
                        "type": "interactive", "interactive": interactive})


async def send_list_message(to: str, body: str, button_text: str, sections: list[dict],
                            header: str | None = None, footer: str | None = None) -> str:
    interactive: dict = {
        "type": "list",
        "body": {"text": body},
        "action": {"button": button_text, "sections": sections},
    }
    if header:
        interactive["header"] = {"type": "text", "text": header}
    if footer:
        interactive["footer"] = {"text": footer}
    return await _send({"messaging_product": "whatsapp", "to": to,
                        "type": "interactive", "interactive": interactive})


async def send_location_message(to: str, latitude: float, longitude: float,
                                name: str | None = None, address: str | None = None) -> str:
    location_data: dict = {"latitude": latitude, "longitude": longitude}
    if name:
        location_data["name"] = name
    if address:
        location_data["address"] = address
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "location",
                        "location": location_data})


async def send_contact_message(to: str, contacts: list[dict]) -> str:
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "contacts",
                        "contacts": contacts})


async def send_reaction(to: str, message_id: str, emoji: str) -> str:
    return await _send({"messaging_product": "whatsapp", "to": to, "type": "reaction",
                        "reaction": {"message_id": message_id, "emoji": emoji}})


async def remove_reaction(to: str, message_id: str) -> str:
    return await send_reaction(to, message_id, "")


async def send_reply_message(to: str, reply_to_message_id: str, body: str) -> str:
    return await _send({
        "messaging_product": "whatsapp", "to": to,
        "context": {"message_id": reply_to_message_id},
        "type": "text", "text": {"body": body},
    })


async def send_with_context(base_payload: dict, reply_to_message_id: str) -> str:
    """Adiciona contexto de resposta a qualquer payload de mensagem."""
    return await _send({**base_payload, "context": {"message_id": reply_to_message_id}})


async def mark_as_read(message_id: str) -> bool:
    data = await send_whatsapp_request(
        {"messaging_product": "whatsapp", "status": "read", "message_id": message_id})
    return data.get("success", False)
```
