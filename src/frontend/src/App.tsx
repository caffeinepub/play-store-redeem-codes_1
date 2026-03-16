import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import {
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Gift,
  ShoppingBag,
  Ticket,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface RedeemCode {
  id: number;
  code: string;
  type: string;
  value: string;
  revealed: boolean;
  claimed: boolean;
}

const INITIAL_CODES: RedeemCode[] = [
  {
    id: 1,
    code: "PLAY-A3K9-MXQZ-7BNW",
    type: "Google Play Credit",
    value: "$5.00",
    revealed: false,
    claimed: false,
  },
  {
    id: 2,
    code: "GOOG-H72P-RFLT-4CVD",
    type: "Premium App",
    value: "3 Months Free",
    revealed: false,
    claimed: false,
  },
  {
    id: 3,
    code: "APPS-9YJE-UWSK-6GTR",
    type: "Google Play Credit",
    value: "$10.00",
    revealed: false,
    claimed: false,
  },
  {
    id: 4,
    code: "GAME-B5NQ-DCVX-2MHF",
    type: "In-Game Currency",
    value: "1000 Gems",
    revealed: false,
    claimed: false,
  },
  {
    id: 5,
    code: "PREM-Z1OA-TLSE-8PWK",
    type: "Google One",
    value: "1 Month Free",
    revealed: false,
    claimed: false,
  },
  {
    id: 6,
    code: "PLAY-V6RU-BYJM-3XCQ",
    type: "Google Play Credit",
    value: "$25.00",
    revealed: false,
    claimed: false,
  },
  {
    id: 7,
    code: "GOOG-F4HD-NZPK-7WEA",
    type: "Premium App",
    value: "Lifetime Access",
    revealed: false,
    claimed: false,
  },
  {
    id: 8,
    code: "APPS-Q8LI-SBTG-5VJO",
    type: "Google Play Credit",
    value: "$2.00",
    revealed: false,
    claimed: false,
  },
  {
    id: 9,
    code: "GAME-E2WC-XFYM-9UDR",
    type: "In-Game Currency",
    value: "5000 Coins",
    revealed: false,
    claimed: false,
  },
  {
    id: 10,
    code: "PREM-K7NB-OQZV-1SLP",
    type: "YouTube Premium",
    value: "2 Months Free",
    revealed: false,
    claimed: false,
  },
];

const TYPE_ICONS: Record<string, typeof Gift> = {
  "Google Play Credit": ShoppingBag,
  "Premium App": Gift,
  "In-Game Currency": Ticket,
  "Google One": Gift,
  "YouTube Premium": Gift,
};

const TYPE_COLORS: Record<string, string> = {
  "Google Play Credit": "bg-play-green text-white",
  "Premium App": "bg-blue-500 text-white",
  "In-Game Currency": "bg-amber-500 text-white",
  "Google One": "bg-indigo-500 text-white",
  "YouTube Premium": "bg-red-500 text-white",
};

export default function App() {
  const [codes, setCodes] = useState<RedeemCode[]>(INITIAL_CODES);

  const availableCount = codes.filter((c) => !c.claimed).length;

  const toggleReveal = (id: number) => {
    setCodes((prev) =>
      prev.map((c) => (c.id === id ? { ...c, revealed: !c.revealed } : c)),
    );
  };

  const copyCode = async (code: RedeemCode) => {
    await navigator.clipboard.writeText(code.code);
    toast.success("Code copied!", {
      description: `${code.code} copied to clipboard.`,
      duration: 2500,
    });
  };

  const claimCode = (id: number) => {
    setCodes((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, claimed: true, revealed: true } : c,
      ),
    );
    const code = codes.find((c) => c.id === id);
    if (code) {
      toast.success("Code claimed!", {
        description: `${code.value} has been added to your account.`,
        duration: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header
        data-ocid="header.section"
        className="bg-play-green text-white shadow-lg sticky top-0 z-40"
      >
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg
              role="img"
              aria-label="Play"
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Play</title>
              <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l15 8.5-15 8.5C4 20.33 3 20.33 3 19.5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight font-display">
              Google Play
            </h1>
            <p className="text-xs text-white/75 leading-tight">Redeem Codes</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {/* Counter Banner */}
        <section
          data-ocid="counter.section"
          className="bg-play-green/10 border border-play-green/20 rounded-2xl px-5 py-4 mb-6 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-muted-foreground font-medium">
              Available Codes
            </p>
            <p className="text-3xl font-bold text-play-green font-display">
              {availableCount}
            </p>
          </div>
          <div className="w-14 h-14 bg-play-green/15 rounded-2xl flex items-center justify-center">
            <Gift className="w-7 h-7 text-play-green" />
          </div>
        </section>

        {/* Codes List */}
        <div data-ocid="codes.list" className="flex flex-col gap-3">
          {codes.map((code, index) => {
            const IconComponent = TYPE_ICONS[code.type] ?? Gift;
            const colorClass =
              TYPE_COLORS[code.type] ?? "bg-primary text-primary-foreground";
            const pos = index + 1;

            return (
              <div
                key={code.id}
                className={[
                  "bg-card rounded-2xl border shadow-card overflow-hidden transition-all duration-300",
                  code.claimed
                    ? "opacity-60 border-border"
                    : "border-border hover:shadow-card-hover hover:-translate-y-0.5",
                  "animate-fade-in",
                ].join(" ")}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {/* Card top accent line */}
                <div
                  className={`h-1 w-full ${code.claimed ? "bg-muted" : "bg-play-green"}`}
                />

                <div className="p-4">
                  {/* Type row */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass}`}
                      >
                        <IconComponent className="w-3 h-3" />
                        {code.type}
                      </span>
                    </div>
                    {code.claimed ? (
                      <Badge className="bg-muted text-muted-foreground border-0 text-xs font-medium">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Claimed
                      </Badge>
                    ) : (
                      <span className="text-sm font-bold text-play-green">
                        {code.value}
                      </span>
                    )}
                  </div>

                  {/* Code display */}
                  <div className="bg-muted/60 rounded-xl px-4 py-3 mb-3 flex items-center justify-between gap-2">
                    <span
                      className={[
                        "font-mono text-sm font-semibold tracking-widest select-all",
                        code.revealed
                          ? "text-foreground animate-reveal-code"
                          : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {code.revealed ? code.code : "●●●●-●●●●-●●●●-●●●●"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      data-ocid={`code.reveal_button.${pos}`}
                      variant="outline"
                      size="sm"
                      className="flex-1 gap-1.5 rounded-xl border-border text-xs font-medium h-9"
                      onClick={() => toggleReveal(code.id)}
                      disabled={code.claimed}
                    >
                      {code.revealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" /> Hide
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" /> Reveal
                        </>
                      )}
                    </Button>

                    <Button
                      data-ocid={`code.primary_button.${pos}`}
                      variant="outline"
                      size="sm"
                      className="flex-1 gap-1.5 rounded-xl border-border text-xs font-medium h-9"
                      onClick={() => copyCode(code)}
                      disabled={code.claimed || !code.revealed}
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </Button>

                    <Button
                      data-ocid={`code.delete_button.${pos}`}
                      size="sm"
                      className="flex-1 gap-1.5 rounded-xl bg-play-green hover:bg-play-green/90 text-white text-xs font-semibold h-9"
                      onClick={() => claimCode(code.id)}
                      disabled={code.claimed}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {code.claimed ? "Claimed" : "Claim"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-5 text-xs text-muted-foreground border-t border-border mt-4">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-play-green hover:underline font-medium"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
