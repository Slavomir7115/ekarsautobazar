"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle, Send, Share2 } from "lucide-react";

export default function ShareVehicleButtons({ title, slug }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://ekarsautobazar.sk/vozidla/${slug}`;
  const shareText = `${title} — EKARS Autobazár Michalovce`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`${shareText}\n${shareUrl}`);

  const links = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: Share2,
      className:
        "hover:border-[#1877F2]/60 hover:bg-[#1877F2]/10 hover:text-[#60A5FA]",
    },
    {
      label: "Messenger",
      href: `fb-messenger://share/?link=${encodedUrl}`,
      icon: Send,
      className:
        "hover:border-[#0099FF]/60 hover:bg-[#0099FF]/10 hover:text-[#38BDF8]",
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedText}`,
      icon: MessageCircle,
      className:
        "hover:border-[#25D366]/60 hover:bg-[#25D366]/10 hover:text-[#4ADE80]",
    },
  ];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback pre staršie prehliadače
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="pt-4 border-t border-dark-border flex flex-col gap-2.5">
      <span className="text-xs font-semibold tracking-wide text-dark-on-surface-muted uppercase">
        Zdieľať vozidlo
      </span>
      <div className="flex flex-wrap gap-2">
        {links.map(({ label, href, icon: Icon, className }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dark-border bg-dark-surface text-dark-on-surface text-xs font-semibold transition-colors ${className}`}
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dark-border bg-dark-surface hover:border-accent/60 hover:bg-accent/10 text-dark-on-surface text-xs font-semibold transition-colors"
        >
          {copied ? (
            <>
              <Check
                className="w-3.5 h-3.5 text-emerald-400"
                aria-hidden="true"
              />
              <span className="text-emerald-400">Skopírované</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kopírovať link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
