import { CardData } from "@/types";

const STORAGE_KEY = "cardcraft_cards";

export function saveCard(card: CardData): void {
  if (typeof window === "undefined") return;
  const existing = getCards();
  const idx = existing.findIndex((c) => c.id === card.id);
  if (idx >= 0) {
    existing[idx] = card;
  } else {
    existing.push(card);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function getCards(): CardData[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function getCardById(id: string): CardData | null {
  return getCards().find((c) => c.id === id) ?? null;
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function buildVCard(card: CardData): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${card.fullName}`,
    `TITLE:${card.role}`,
    `ORG:${card.company}`,
    `EMAIL:${card.email}`,
    `TEL:${card.phone}`,
    `URL:${card.website}`,
    `NOTE:${card.bio}`,
    "END:VCARD",
  ].join("\n");
}
