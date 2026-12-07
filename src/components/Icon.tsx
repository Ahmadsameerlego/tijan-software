import {
  Crown, ShieldCheck, Gauge, Handshake, Smartphone, Boxes, Users, Workflow,
  Sparkles, Landmark, type LucideProps,
} from "lucide-react";

const map = { Crown, ShieldCheck, Gauge, Handshake, Smartphone, Boxes, Users, Workflow, Sparkles, Landmark };

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Sparkles;
  return <C {...props} />;
}
