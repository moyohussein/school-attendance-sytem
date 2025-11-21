import { QueryProvider } from '@/lib/providers/QueryProvider';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryProvider>
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 relative overflow-hidden flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-100/40 via-transparent to-purple-100/40 dark:from-blue-900/20 dark:to-purple-900/20 pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-md">
          {children}
        </div>
      </div>
    </QueryProvider>
  );
}
