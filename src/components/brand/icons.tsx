import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export const SearchIcon = (p: Props) => (
  <svg {...line} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
);

export const BagIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M5 8.5h14l1 12H4z" />
    <path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4" />
  </svg>
);

export const HeartIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M12 20 3.5 11.2a4.9 4.9 0 0 1 0-6.6 4.5 4.5 0 0 1 6.4 0L12 6.8l2.1-2.2a4.5 4.5 0 0 1 6.4 0 4.9 4.9 0 0 1 0 6.6z" />
  </svg>
);

export const ShareIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M12 15V3.5m-4 4 4-4 4 4M6 11.5H4.5v9h15v-9H18" />
  </svg>
);

export const MenuIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M3 8.5h18M3 15.5h12" />
  </svg>
);

export const CloseIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="m5.5 5.5 13 13m0-13-13 13" />
  </svg>
);

export const PlusIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const CheckIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const ChevronIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);

export const InstagramIcon = (p: Props) => (
  <svg {...line} {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.7" />
    <path d="M16.6 7.4h.01" strokeWidth={1.9} />
  </svg>
);

export const FacebookIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M16.5 4H14.6C12.3 4 11 5.4 11 7.6V20M8 11.5h7.5" />
  </svg>
);

export const WhatsAppIcon = (p: Props) => (
  <svg {...line} {...p}>
    <path d="M4 20l1.2-4A8 8 0 1 1 8.300 19z" />
    <path d="M9.300 8.400c-.6.500-.8 1.300-.5 2.200.7 2.100 2.400 3.800 4.500 4.500.9.300 1.700.1 2.200-.5l.4-.7-1.900-1.200-.9.800a5.400 5.400 0 0 1-2.500-2.500l.8-.9-1.200-1.900z" />
  </svg>
);
