import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

const MODEL = "claude-opus-4-7";

const ExtractedReceiptSchema = z.object({
  merchant: z.string(),
  date: z.string(),
  total: z.number(),
  currency: z.string().default("USD"),
  line_items: z
    .array(z.object({ name: z.string(), amount: z.number() }))
    .optional(),
  source_hint: z.enum(["credit_card", "venmo", "splitwise", "receipt"]).optional(),
});

export type ExtractedReceipt = z.infer<typeof ExtractedReceiptSchema>;

function client(): Anthropic {
  const k = process.env.ANTHROPIC_API_KEY;
  if (!k) throw new Error("ANTHROPIC_API_KEY not set in .env.local");
  return new Anthropic({ apiKey: k });
}

const SYSTEM = `You extract structured transaction data from receipt, credit card statement, Venmo, or Splitwise screenshots.

Return ONLY valid JSON matching this schema:
{
  "merchant": string,         // e.g. "Taco Bell"
  "date": string,             // ISO date YYYY-MM-DD
  "total": number,            // total amount charged, positive
  "currency": string,         // ISO code, default USD
  "line_items": [{"name": string, "amount": number}],  // optional
  "source_hint": "credit_card" | "venmo" | "splitwise" | "receipt"
}

No commentary. No code fences. If multiple transactions are visible, return the largest/primary one.`;

export async function extractReceiptFromImage(
  imageBase64: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp" | "image/gif",
): Promise<ExtractedReceipt> {
  const res = await client().messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType, data: imageBase64 },
          },
          { type: "text", text: "Extract the transaction as JSON." },
        ],
      },
    ],
  });
  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  const jsonStart = text.indexOf("{");
  const jsonEnd = text.lastIndexOf("}");
  if (jsonStart < 0 || jsonEnd < 0) {
    throw new Error(`Could not parse JSON from model response: ${text.slice(0, 200)}`);
  }
  const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));
  return ExtractedReceiptSchema.parse(parsed);
}

const MERCHANT_MATCH_SYSTEM = `You judge whether a vague Splitwise expense description and a specific credit card / Venmo merchant refer to the same real-world transaction.

Respond with ONLY a JSON array, one element per pair, in input order:
[{"match": boolean, "confidence": 0.0-1.0, "reason": string}]

Examples:
- "dinner" vs "TACO BELL #1234" -> match=true (dinner could be tacos)
- "groceries" vs "WHOLE FOODS" -> match=true
- "uber" vs "LYFT" -> match=false (different company)
- "rent" vs "AMC THEATRES" -> match=false`;

export async function judgeMerchantMatches(
  pairs: Array<{ splitwise_desc: string; other_merchant: string }>,
): Promise<Array<{ match: boolean; confidence: number; reason: string }>> {
  if (pairs.length === 0) return [];
  const userMsg = pairs
    .map(
      (p, i) =>
        `${i + 1}. Splitwise: "${p.splitwise_desc}"  |  Merchant: "${p.other_merchant}"`,
    )
    .join("\n");
  const res = await client().messages.create({
    model: MODEL,
    max_tokens: 2048,
    system: [
      { type: "text", text: MERCHANT_MATCH_SYSTEM, cache_control: { type: "ephemeral" } },
    ],
    messages: [{ role: "user", content: userMsg }],
  });
  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start < 0 || end < 0) return pairs.map(() => ({ match: false, confidence: 0, reason: "parse-failed" }));
  try {
    const arr = JSON.parse(text.slice(start, end + 1));
    return pairs.map((_, i) => arr[i] ?? { match: false, confidence: 0, reason: "missing" });
  } catch {
    return pairs.map(() => ({ match: false, confidence: 0, reason: "parse-failed" }));
  }
}
