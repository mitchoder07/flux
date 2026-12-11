import type { CoinId } from "@/lib/data";

interface Props {
  id: CoinId;
  size?: number;
  className?: string;
}

export function AssetIcon({ id, size = 32, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label={`${id} token icon`}
    >
      <Token id={id} />
    </svg>
  );
}

export function Token({ id }: { id: CoinId }) {
  switch (id) {
    case "BTC":
      return <BtcMark />;
    case "ETH":
      return <EthMark />;
    case "USDT":
      return <UsdtMark />;
    case "USDC":
      return <UsdcMark />;
    case "SOL":
      return <SolMark />;
    case "MATIC":
      return <MaticMark />;
    case "NGN":
      return <NgnMark />;
    case "BNB":
      return <BnbMark />;
    default:
      return null;
  }
}

function BtcMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#F7931A" />
      <g transform="translate(16 16) rotate(14)">
        <path
          d="M-5.2 -7.4 H0 A4.6 3.15 0 0 1 0 -1.1 A4.9 4.25 0 0 1 0 7.4 H-5.2 Z M-3.4 -5.4 H-1.7 A3.9 1.6 0 0 1 -1.7 -2.2 H-3.4 Z M-3.4 -0.1 H-1.5 A4.2 2.75 0 0 1 -1.5 5.4 H-3.4 Z"
          fill="#FFFFFF"
          fillRule="evenodd"
        />
        <rect x="-2.5" y="-10.8" width="2.1" height="4" rx="1.05" fill="#FFFFFF" />
        <rect x="0.8" y="-10.8" width="2.1" height="4" rx="1.05" fill="#FFFFFF" />
        <rect x="-2.5" y="6.8" width="2.1" height="4" rx="1.05" fill="#FFFFFF" />
        <rect x="0.8" y="6.8" width="2.1" height="4" rx="1.05" fill="#FFFFFF" />
      </g>
    </g>
  );
}

function EthMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#627EEA" />
      <polygon points="16,5.7 21.9,13.3 16,17.1 10.1,13.3" fill="#FFFFFF" />
      <polygon points="16,26.7 21.9,14.6 16,18.4 10.1,14.6" fill="#FFFFFF" opacity="0.75" />
    </g>
  );
}

function UsdtMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#26A17B" />
      <rect x="6" y="4.5" width="20" height="3.4" rx="1.7" fill="#FFFFFF" />
      <rect x="13.8" y="4.5" width="4.4" height="23" rx="2.2" fill="#FFFFFF" />
      <rect x="4.5" y="12.4" width="23" height="3.4" rx="1.7" fill="#FFFFFF" />
    </g>
  );
}

function UsdcMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#2775CA" />
      <path
        d="M19.6 10.2 C 18.4 8.2 13.2 8.2 13.2 10.4 C 13.2 12.4 19.6 13.4 19.6 16 C 19.6 18.6 12.0 20.2 13.2 22 C 14.4 24.2 19.6 23.8 19.6 21.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x="14.9" y="4.4" width="2.2" height="4.4" rx="1.1" fill="#FFFFFF" />
      <rect x="14.9" y="23.2" width="2.2" height="4.4" rx="1.1" fill="#FFFFFF" />
    </g>
  );
}

function SolMark() {
  return (
    <g>
      <defs>
        <linearGradient id="solG1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9945FF" />
          <stop offset="1" stopColor="#14F195" />
        </linearGradient>
        <linearGradient id="solG2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#14F195" />
          <stop offset="1" stopColor="#9945FF" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill="#101418" />
      <g transform="translate(16 16)">
        <rect x="-8.7" y="-5.6" width="17.4" height="2.7" rx="1.35" fill="url(#solG1)" />
        <rect x="-8.7" y="-1.35" width="17.4" height="2.7" rx="1.35" fill="url(#solG2)" />
        <rect x="-8.7" y="2.9" width="17.4" height="2.7" rx="1.35" fill="url(#solG1)" />
      </g>
    </g>
  );
}

function MaticMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#8247E5" />
      <path
        d="M11.3 20.8 V11.2 L16 16.3 L20.7 11.2 V20.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function NgnMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#017A4D" />
      <path
        d="M11 9 V23 M21 9 V23 M11 9 L21 23 M10.2 14.2 H21.8 M10.2 17.8 H21.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function BnbMark() {
  return (
    <g>
      <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
      <g fill="#FFFFFF">
        <rect x="13.9" y="13.9" width="4.2" height="4.2" rx="0.6" transform="rotate(45 16 16)" />
        <rect x="13.9" y="5.4" width="4.2" height="4.2" rx="0.6" transform="rotate(45 16 7.5)" />
        <rect x="13.9" y="22.4" width="4.2" height="4.2" rx="0.6" transform="rotate(45 16 24.5)" />
        <rect x="5.4" y="13.9" width="4.2" height="4.2" rx="0.6" transform="rotate(45 7.5 16)" />
        <rect x="22.4" y="13.9" width="4.2" height="4.2" rx="0.6" transform="rotate(45 24.5 16)" />
      </g>
    </g>
  );
}
