"use client";
import { ExternalLink, MailCheck, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, Card, PageHeader } from "@/components/ui";

// Le centre de mail tourne sur le Mac (Keeply-Prospection/server.py, port 8770) : photos, cartes,
// e-mails des commerces et envoi restent sur le Mac. HQ l'affiche tel quel, avec toutes ses fonctions.
const LOCAL = "http://127.0.0.1:8770";
const PAGE = `${LOCAL}/dashboard/index.html`;

type State = "check" | "ok" | "off";

export default function CentreMailPage() {
  const [state, setState] = useState<State>("check");
  const [key, setKey] = useState(0);

  // Le serveur du Mac répond-il ? (requête opaque : on teste seulement qu'il est joignable)
  useEffect(() => {
    let alive = true;
    fetch(`${LOCAL}/api/mail/config`, { mode: "no-cors", cache: "no-store" })
      .then(() => alive && setState("ok"))
      .catch(() => alive && setState("off"));
    return () => {
      alive = false;
    };
  }, [key]);
  const reload = () => {
    setState("check");
    setKey((k) => k + 1);
  };

  return (
    <div className="flex h-[calc(100dvh-7rem)] flex-col">
      <PageHeader
        title="Centre de mail"
        icon={<MailCheck />}
        subtitle="Cartes, mails et envois des prospects, depuis contact@keeplyfidelity.app."
        actions={
          <div className="flex gap-2">
            <Button variant="ghost" onClick={reload}>
              <RefreshCw /> Recharger
            </Button>
            <Button variant="ghost" onClick={() => window.open(PAGE, "_blank", "noopener")}>
              <ExternalLink /> Ouvrir en grand
            </Button>
          </div>
        }
      />
      {state === "off" ? (
        <Card className="mx-auto mt-10 max-w-xl p-7 text-[15px] leading-relaxed">
          <h2 className="font-display text-xl font-bold">Le centre de mail est éteint sur le Mac</h2>
          <p className="mt-2 text-ink-2">
            Il fonctionne seulement depuis ton Mac, quand son serveur tourne. Pour le relancer, colle cette commande dans le Terminal :
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-black/5 p-3 text-[13px] dark:bg-white/5">
            cd ~/Projet\ App/FIDLY\ V1/Keeply-Prospection && nohup python3 server.py &gt;/tmp/keeply-prospection.log 2&gt;&amp;1 &amp;
          </pre>
          <Button className="mt-4" onClick={reload}>
            <RefreshCw /> Réessayer
          </Button>
        </Card>
      ) : (
        <iframe
          key={key}
          src={PAGE}
          title="Centre de mail Keeply"
          className="min-h-0 w-full flex-1 rounded-2xl border border-black/10 bg-[#0f0d1a] dark:border-white/10"
          allow="clipboard-read; clipboard-write"
        />
      )}
    </div>
  );
}
