"use client";

import { ArrowDownLeft, ArrowUpRight, BadgeCheck, Bell, BellRing, Repeat, ShieldAlert, TrendingUp } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import type { NotifType } from "@/lib/data";
import { useFlux } from "@/lib/store";

const TYPE_STYLES: Record<NotifType, { bg: string; fg: string; Icon: typeof BellRing }> = {
  receive: { bg: "bg-up/15", fg: "text-up2", Icon: ArrowDownLeft },
  send: { bg: "bg-down/15", fg: "text-down2", Icon: ArrowUpRight },
  swap: { bg: "bg-primary/15", fg: "text-primary3", Icon: Repeat },
  price: { bg: "bg-warn/15", fg: "text-warn2", Icon: TrendingUp },
  security: { bg: "bg-down/15", fg: "text-down2", Icon: ShieldAlert },
  kyc: { bg: "bg-up/15", fg: "text-up2", Icon: BadgeCheck },
};

export default function NotificationsPage() {
  const notifications = useFlux((s) => s.notifications);
  const markRead = useFlux((s) => s.markRead);
  const markAllRead = useFlux((s) => s.markAllRead);
  const prefs = useFlux((s) => s.notifPrefs);
  const setNotifPref = useFlux((s) => s.setNotifPref);

  const unread = notifications.filter((n) => !n.read).length;
  const groups: { label: string; items: typeof notifications }[] = [];
  notifications.forEach((n) => {
    const g = groups.find((x) => x.label === n.group);
    if (g) g.items.push(n);
    else groups.push({ label: n.group, items: [n] });
  });

  return (
    <div className="min-h-screen pb-28">
      <AppHeader
        title="Notifications"
        back="/settings"
        right={
          unread > 0 ? (
            <button
              type="button"
              onClick={markAllRead}
              className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-primary3 active:bg-primary/10"
            >
              Mark all read
            </button>
          ) : null
        }
      />

      <main className="px-5 pt-4">
        <div className="flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3">
          <BellRing className="h-4.5 w-4.5 text-primary3" />
          <p className="text-[13px] font-medium text-ink">
            {unread > 0 ? `${unread} unread notification${unread === 1 ? "" : "s"}` : "You are all caught up"}
          </p>
        </div>

        {groups.map((group) => (
          <section key={group.label} aria-label={group.label} className="mt-5">
            <p className="mb-1 px-1 text-[11px] font-semibold tracking-wide text-ink3">{group.label}</p>
            <div className="overflow-hidden rounded-2xl border border-line bg-card">
              {group.items.map((n, i) => {
                const style = TYPE_STYLES[n.type];
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => markRead(n.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors active:bg-field ${
                      i > 0 ? "border-t border-hair" : ""
                    }`}
                  >
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${style.bg}`}>
                      <style.Icon className={`h-4.5 w-4.5 ${style.fg}`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[14.5px] font-semibold text-ink">{n.title}</span>
                        {!n.read ? <span className="h-2 w-2 shrink-0 rounded-full bg-primary3" /> : null}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink2">{n.description}</span>
                      <span className="mt-1 block text-[11px] text-ink3">{n.time}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <section aria-label="Notification preferences" className="mt-7">
          <p className="mb-2 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink3">Preferences</p>
          <div className="divide-y divide-hair overflow-hidden rounded-2xl border border-line bg-card">
            <PrefRow
              title="Transaction alerts"
              subtitle="Sends, receives and swaps"
              checked={prefs.transactions}
              onToggle={(v) => setNotifPref("transactions", v)}
            />
            <PrefRow
              title="Price alerts"
              subtitle="Coins you watch and alert targets"
              checked={prefs.prices}
              onToggle={(v) => setNotifPref("prices", v)}
            />
            <PrefRow
              title="Security alerts"
              subtitle="New logins and device changes"
              checked={prefs.security}
              onToggle={(v) => setNotifPref("security", v)}
            />
            <PrefRow
              title="Product updates"
              subtitle="New features and releases"
              checked={prefs.updates}
              onToggle={(v) => setNotifPref("updates", v)}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function PrefRow({
  title,
  subtitle,
  checked,
  onToggle,
}: {
  title: string;
  subtitle: string;
  checked: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="flex-1">
        <p className="text-[14.5px] font-medium text-ink">{title}</p>
        <p className="text-[11.5px] text-ink3">{subtitle}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onToggle(!checked)}
        className={`relative rounded-full transition-colors ${checked ? "bg-primary" : "bg-line"}`}
        style={{ height: 26, width: 44 }}
      >
        <span
          className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[21px]" : "left-[3px]"}`}
        />
      </button>
    </div>
  );
}
