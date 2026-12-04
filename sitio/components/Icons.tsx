// Simple line icons, drawn for this site.
const common = { width: 32, height: 32, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function Icon({ name }: { name: string }) {
  switch (name) {
    case "battery":
      return (<svg {...common}><rect x="5" y="9" width="20" height="14" rx="3" /><path d="M28 14v4M15 12l-3 5h5l-3 5" /></svg>);
    case "off":
      return (<svg {...common}><path d="M4 26h24M7 26V14l9-8 9 8v12" /><circle cx="16" cy="16" r="3" /></svg>);
    case "grid":
      return (<svg {...common}><path d="M6 8h20l-3 12H9L6 8zM12 8l-1 12M20 8l1 12M8 14h16M16 20v7M11 27h10" /></svg>);
    case "biz":
      return (<svg {...common}><path d="M4 27V12l8 5v-5l8 5V6h8v21H4z" /></svg>);
    default:
      return (<svg {...common}><rect x="4" y="6" width="24" height="16" rx="2" /><path d="M9 17l4-4 3 3 5-6M12 27h8M16 22v5" /></svg>);
  }
}

export function WhatsAppIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.400-.7-2.300-1.200-3.200-2.700-.2-.3.200-.3.700-1.100.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
