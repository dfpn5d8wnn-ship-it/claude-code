import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cfa-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cfa-dark/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cfa-blue to-cfa-green rounded-lg flex items-center justify-center font-bold text-lg text-white">
                CFA
              </div>
              <span className="font-semibold text-lg text-white hidden sm:block">
                Cooperative Freight Alliance
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,102,255,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,210,106,0.1),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-cfa-green rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">Launching in Australia 2026</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white">
              Freight Without
              <span className="gradient-text"> The Middleman</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-xl">
              CFA connects Australian shippers directly with carriers. No brokers taking 15-20% margins. No wasted hours. Just technology powering real transport work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/register?role=shipper">
                <Button size="xl">I'm a Shipper</Button>
              </Link>
              <Link href="/register?role=carrier">
                <Button size="xl" variant="success">I'm a Carrier</Button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-cfa-blue">$80B+</div>
                <div className="text-sm text-gray-500">AU Freight Market</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cfa-orange">15-20%</div>
                <div className="text-sm text-gray-500">Broker Margins</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cfa-green">5%</div>
                <div className="text-sm text-gray-500">CFA Platform Fee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
            Why Choose <span className="gradient-text">CFA</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-cfa-blue/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-cfa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Save Money</h3>
              <p className="text-gray-400">
                Only 5% platform fee vs 15-20% broker margins. Keep more money in your pocket.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-cfa-green/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-cfa-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Get Paid Fast</h3>
              <p className="text-gray-400">
                Payment within 24-48 hours of delivery. No more waiting 45+ days.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-cfa-orange/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-cfa-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Verified Partners</h3>
              <p className="text-gray-400">
                All carriers are verified with insurance and safety records. Book with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Join the Freight Revolution?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Sign up now and be among the first to experience the future of Australian freight.
          </p>
          <Link href="/register">
            <Button size="xl">Create Free Account</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-cfa-blue to-cfa-green rounded-lg flex items-center justify-center font-bold text-sm text-white">
                CFA
              </div>
              <span className="text-gray-400">Cooperative Freight Alliance</span>
            </div>
            <p className="text-gray-500 text-sm">
              &copy; 2026 CFA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
