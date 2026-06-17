"use client";
import { CardData, Industry } from "@/types";

const INDUSTRIES: Industry[] = [
  "Tech Startup",
  "Law Firm",
  "Healthcare",
  "Creative Agency",
  "Finance",
  "Education",
  "Real Estate",
  "Consulting",
  "Other",
];

interface Props {
  card: CardData;
  onChange: (card: CardData) => void;
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  name: keyof CardData;
  value: string;
  onChange: (name: keyof CardData, val: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
      />
    </div>
  );
}

export default function CardForm({ card, onChange }: Props) {
  const set = (name: keyof CardData, val: string) =>
    onChange({ ...card, [name]: val });

  return (
    <div className="space-y-6">
      {/* Personal */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
          Your Details
        </h3>
        <div className="space-y-3">
          <Field label="Full Name" name="fullName" value={card.fullName} onChange={set} placeholder="Jane Doe" required />
          <Field label="Role / Title" name="role" value={card.role} onChange={set} placeholder="Product Designer" required />
          <Field label="Company" name="company" value={card.company} onChange={set} placeholder="Acme Inc." />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Industry <span className="text-rose-500">*</span>
            </label>
            <select
              value={card.industry}
              onChange={(e) => set("industry", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
          Contact Info
        </h3>
        <div className="space-y-3">
          <Field label="Email" name="email" value={card.email} onChange={set} placeholder="jane@company.com" type="email" />
          <Field label="Phone" name="phone" value={card.phone} onChange={set} placeholder="+1 (555) 000-0000" type="tel" />
          <Field label="Website" name="website" value={card.website} onChange={set} placeholder="https://yoursite.com" type="url" />
        </div>
      </section>

      {/* Social */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
          Social
        </h3>
        <div className="space-y-3">
          <Field label="LinkedIn URL" name="linkedin" value={card.linkedin} onChange={set} placeholder="https://linkedin.com/in/janedoe" />
          <Field label="Twitter / X" name="twitter" value={card.twitter} onChange={set} placeholder="@janedoe" />
        </div>
      </section>

      {/* Bio */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
          Bio
        </h3>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700">Short Bio</label>
          <textarea
            value={card.bio}
            onChange={(e) => set("bio", e.target.value)}
            placeholder="A brief sentence or two about yourself..."
            rows={3}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
          />
        </div>
      </section>
    </div>
  );
}
