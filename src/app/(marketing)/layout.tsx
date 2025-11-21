import { QueryProvider } from '@/lib/providers/QueryProvider';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QueryProvider>{children}</QueryProvider>;
}
