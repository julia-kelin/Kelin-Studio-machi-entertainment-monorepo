import { ConsoleShell } from "@/components/console/ConsoleShell";

export const metadata = { title: "Organiser console" };

export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  return <ConsoleShell>{children}</ConsoleShell>;
}
