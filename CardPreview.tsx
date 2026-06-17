"use client";
import { CardData } from "@/types";
import { getThemeByIndustry } from "@/lib/themes";
import { Globe, Mail, Phone, Linkedin, Twitter, Building2 } from "lucide-react";

interface Props {
  card: CardData;
  mini?: boolean;
}

export default function CardPreview({ card, mini = false }: Props) {
  const theme = getThemeByIndustry(card.industry);
  const initials = card.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`
        relative rounded-2xl border shadow-2xl overflow-hidden
        ${theme.card} ${mini ? "p-5" : "p-8"}
        transition-all duration-300
      `}
      style={{ background: "rgba(0,0,0,0.01)" }}
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.bg} opacity-100 -z-10`} />

      {/* Header */}
      <div className={`flex items-start gap-4 ${mini ? "mb-3" : "mb-6"}`}>
        {/* Avatar */}
        <div
          className={`
            rounded-xl flex items-center justify-center font-bold flex-shrink-0
            ${mini ? "w-12 h-12 text-sm" : "w-16 h-16 text-xl"}
            ${theme.badge} border
          `}
        >
          {initials || "CC"}
        </div>
        <div className="min-w-0">
          <h2
            className={`font-bold leading-tight ${theme.text} ${theme.font} ${
              mini ? "text-base" : "text-2xl"
            }`}
          >
            {card.fullName || "Your Name"}
          </h2>
          <p className={`${theme.accent} font-medium ${mini ? "text-xs" : "text-sm"} mt-0.5`}>
            {card.role || "Your Title"}
          </p>
          {card.company && (
            <p className={`${theme.subtext} flex items-center gap-1 ${mini ? "text-xs" : "text-sm"} mt-0.5`}>
              <Building2 className={mini ? "w-3 h-3" : "w-3.5 h-3.5"} />
              {card.company}
            </p>
          )}
        </div>
      </div>

      {/* Industry badge */}
      <div className={`inline-flex mb-${mini ? "3" : "5"}`}>
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${theme.badge}`}>
          {card.industry}
        </span>
      </div>

      {/* Bio */}
      {card.bio && !mini && (
        <p className={`${theme.subtext} text-sm leading-relaxed mb-5 border-t ${theme.border} pt-4`}>
          {card.bio}
        </p>
      )}

      {/* Contact info */}
      <div className={`space-y-${mini ? "1.5" : "2.5"} ${mini ? "" : "border-t pt-4"} ${theme.border}`}>
        {card.email && (
          <a
            href={`mailto:${card.email}`}
            className={`flex items-center gap-2 ${theme.subtext} hover:${theme.accent} transition-colors ${
              mini ? "text-xs" : "text-sm"
            }`}
          >
            <Mail className={mini ? "w-3 h-3" : "w-4 h-4"} />
            <span className="truncate">{card.email}</span>
          </a>
        )}
        {card.phone && (
          <a
            href={`tel:${card.phone}`}
            className={`flex items-center gap-2 ${theme.subtext} hover:${theme.accent} transition-colors ${
              mini ? "text-xs" : "text-sm"
            }`}
          >
            <Phone className={mini ? "w-3 h-3" : "w-4 h-4"} />
            <span>{card.phone}</span>
          </a>
        )}
        {card.website && (
          <a
            href={card.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 ${theme.subtext} hover:${theme.accent} transition-colors ${
              mini ? "text-xs" : "text-sm"
            }`}
          >
            <Globe className={mini ? "w-3 h-3" : "w-4 h-4"} />
            <span className="truncate">{card.website.replace(/^https?:\/\//, "")}</span>
          </a>
        )}
        {card.linkedin && (
          <a
            href={card.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 ${theme.subtext} hover:${theme.accent} transition-colors ${
              mini ? "text-xs" : "text-sm"
            }`}
          >
            <Linkedin className={mini ? "w-3 h-3" : "w-4 h-4"} />
            <span className="truncate">{card.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")}</span>
          </a>
        )}
        {card.twitter && (
          <a
            href={`https://twitter.com/${card.twitter.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 ${theme.subtext} hover:${theme.accent} transition-colors ${
              mini ? "text-xs" : "text-sm"
            }`}
          >
            <Twitter className={mini ? "w-3 h-3" : "w-4 h-4"} />
            <span>{card.twitter.startsWith("@") ? card.twitter : `@${card.twitter}`}</span>
          </a>
        )}
      </div>
    </div>
  );
}
