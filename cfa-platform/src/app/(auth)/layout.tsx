import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cfa-dark flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-cfa-blue/20 via-transparent to-cfa-green/10" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cfa-blue to-cfa-green rounded-xl flex items-center justify-center font-bold text-xl text-white">
              CFA
            </div>
            <span className="font-semibold text-xl text-white">
              Cooperative Freight Alliance
            </span>
          </Link>

          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-white mb-6">
              The Future of
              <span className="gradient-text"> Australian Freight</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Join thousands of shippers and carriers who are already saving money and time with CFA's direct freight marketplace.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-cfa-blue">5%</div>
                <div className="text-sm text-gray-500 mt-1">Platform fee only</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cfa-green">24-48h</div>
                <div className="text-sm text-gray-500 mt-1">Payment speed</div>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-500">
            &copy; 2026 Cooperative Freight Alliance
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cfa-blue to-cfa-green rounded-lg flex items-center justify-center font-bold text-lg text-white">
                CFA
              </div>
              <span className="font-semibold text-lg text-white">CFA</span>
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
