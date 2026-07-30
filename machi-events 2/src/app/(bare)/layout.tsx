/** Focused flows (checkout, sign-in) — no site nav, no footer. */
export default function BareLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
