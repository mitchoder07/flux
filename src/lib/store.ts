"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  ASSETS,
  ASSET_ORDER,
  INITIAL_BALANCES,
  NOTIFICATIONS,
  TRANSACTIONS,
  type AssetId,
  type Notif,
  type Tx,
} from "./data";

export interface Toast {
  id: number;
  message: string;
  kind: "success" | "error" | "info";
}

export interface AddressBookEntry {
  id: string;
  label: string;
  name: string;
  address: string;
}

export interface StakedPosition {
  id: string;
  asset: AssetId;
  amount: number;
  apy: number;
  dateLabel: string;
}

export interface PriceAlert {
  id: string;
  coin: string;
  target: number;
}

interface FluxState {
  authed: boolean;
  user: { name: string; email: string };
  balances: Record<AssetId, number>;
  transactions: Tx[];
  notifications: Notif[];
  addressBook: AddressBookEntry[];
  favorites: string[];
  priceAlerts: PriceAlert[];
  staked: StakedPosition[];
  toasts: Toast[];
  twoFA: boolean;
  biometric: boolean;
  pinEnabled: boolean;
  devices: { id: string; name: string; detail: string; current: boolean }[];
  notifPrefs: { transactions: boolean; prices: boolean; security: boolean; updates: boolean };
  login: (email: string, name?: string) => void;
  logout: () => void;
  addTx: (tx: Tx) => void;
  setBalance: (asset: AssetId, value: number) => void;
  applyDelta: (asset: AssetId, delta: number) => void;
  toggleFavorite: (coin: string) => void;
  addAlert: (coin: string, target: number) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  setTwoFA: (v: boolean) => void;
  setBiometric: (v: boolean) => void;
  setPin: (v: boolean) => void;
  revokeDevice: (id: string) => void;
  revokeAll: () => void;
  setNotifPref: (key: keyof FluxState["notifPrefs"], v: boolean) => void;
  addStake: (asset: AssetId, amount: number, apy: number) => void;
  addAddress: (entry: AddressBookEntry) => void;
  toast: (message: string, kind?: Toast["kind"]) => void;
  dismissToast: (id: number) => void;
}

let toastId = 1;
let stakeId = 1;
let alertId = 1;
let addrId = 1;

export const useFlux = create<FluxState>()(
  persist(
    (set) => ({
    authed: false,
    user: { name: "Ada Obi", email: "ada.obi@example.com" },
    balances: { ...INITIAL_BALANCES },
    transactions: [...TRANSACTIONS],
    notifications: NOTIFICATIONS.map((n) => ({ ...n })),
    addressBook: [
      { id: "ab1", label: "Mom", name: "Adaeze Okafor", address: "0x8Fa310f4B0a3D5c2F9A5f7B49a17e1e329c33c91D" },
      { id: "ab2", label: "Chidi", name: "Chinedu Obi", address: "0x4bE2f79a8Cd6553DcB7C6b2fF6Aa4b12C36b77A3" },
      { id: "ab3", label: "Office", name: "Office Payout", address: "0x31A2b852D4B0C7C38B9A24d31f4E5a7C8e229fC4" },
    ],
    favorites: ["SOL", "ETH"],
    priceAlerts: [],
    staked: [],
    toasts: [],
    twoFA: false,
    biometric: true,
    pinEnabled: true,
    devices: [
      { id: "d1", name: "iPhone 13 Pro", detail: "This device, Lagos, NG", current: true },
      { id: "d2", name: "MacBook Pro", detail: "Lagos, NG, Dec 8, 2026", current: false },
      { id: "d3", name: "Chrome on Windows", detail: "Abuja, NG, Dec 3, 2026", current: false },
    ],
    notifPrefs: { transactions: true, prices: true, security: true, updates: false },

    login: (email, name) =>
      set((s) => ({ authed: true, user: { name: name ?? s.user.name, email } })),
    logout: () => set({ authed: false }),
    addTx: (tx) => set((s) => ({ transactions: [tx, ...s.transactions] })),
    setBalance: (asset, value) =>
      set((s) => ({ balances: { ...s.balances, [asset]: value } })),
    applyDelta: (asset, delta) =>
      set((s) => ({ balances: { ...s.balances, [asset]: s.balances[asset] + delta } })),
    toggleFavorite: (coin) =>
      set((s) => ({
        favorites: s.favorites.includes(coin)
          ? s.favorites.filter((f) => f !== coin)
          : [...s.favorites, coin],
      })),
    addAlert: (coin, target) => {
      const id = `alert${alertId++}`;
      set((s) => ({ priceAlerts: [...s.priceAlerts, { id, coin, target }] }));
    },
    markRead: (id) =>
      set((s) => ({
        notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      })),
    markAllRead: () =>
      set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    setTwoFA: (v) => set({ twoFA: v }),
    setBiometric: (v) => set({ biometric: v }),
    setPin: (v) => set({ pinEnabled: v }),
    revokeDevice: (id) =>
      set((s) => ({ devices: s.devices.filter((d) => d.id !== id) })),
    revokeAll: () => set((s) => ({ devices: s.devices.filter((d) => d.current) })),
    setNotifPref: (key, v) =>
      set((s) => ({ notifPrefs: { ...s.notifPrefs, [key]: v } })),
    addStake: (asset, amount, apy) => {
      const id = `stake${stakeId++}`;
      set((s) => ({
        staked: [
          { id, asset, amount, apy, dateLabel: "DEC 11, 2026" },
          ...s.staked,
        ],
        balances: { ...s.balances, [asset]: s.balances[asset] - amount },
      }));
    },
    addAddress: (entry) => {
      const id = `ab${addrId++}`;
      set((s) => ({ addressBook: [...s.addressBook, { ...entry, id }] }));
    },
    toast: (message, kind = "success") => {
      const id = toastId++;
      set((s) => ({ toasts: [...s.toasts, { id, message, kind }] }));
      setTimeout(() => {
        useFlux.getState().dismissToast(id);
      }, 2500);
    },
    dismissToast: (id) =>
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: "flux-session-v1",
      storage: createJSONStorage(() => localStorage),
      // SSR-safe: the store starts with defaults on the server AND on the
      // first client render (no hydration mismatch). SessionSync rehydrates
      // the persisted session from localStorage right after mount.
      skipHydration: true,
      // toasts are transient UI state - never persisted.
      partialize: (s) => ({
        authed: s.authed,
        user: s.user,
        balances: s.balances,
        transactions: s.transactions,
        notifications: s.notifications,
        addressBook: s.addressBook,
        favorites: s.favorites,
        priceAlerts: s.priceAlerts,
        staked: s.staked,
        twoFA: s.twoFA,
        biometric: s.biometric,
        pinEnabled: s.pinEnabled,
        devices: s.devices,
        notifPrefs: s.notifPrefs,
      }),
    }
  )
);

export function totalBalance(balances: Record<AssetId, number>): number {
  return ASSET_ORDER.reduce((sum, id) => sum + balances[id] * ASSETS[id].price, 0);
}

export function portfolioChange24h(balances: Record<AssetId, number>): { delta: number; pct: number } {
  const total = totalBalance(balances);
  let delta = 0;
  ASSET_ORDER.forEach((id) => {
    const value = balances[id] * ASSETS[id].price;
    delta += (value * ASSETS[id].change) / 100;
  });
  return { delta, pct: total > 0 ? (delta / (total - delta)) * 100 : 0 };
}
