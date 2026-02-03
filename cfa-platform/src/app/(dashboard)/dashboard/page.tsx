import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user?.id)
    .single();

  const isCarrier = profile?.role === 'carrier';

  // Fetch stats (placeholder for now)
  const stats = isCarrier
    ? {
        activeLoads: 3,
        pendingBids: 5,
        completedLoads: 47,
        earnings: 156420,
      }
    : {
        activeLoads: 2,
        postedLoads: 8,
        completedLoads: 23,
        totalSpent: 89350,
      };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {profile?.first_name}
        </h1>
        <p className="text-gray-400">
          Here's what's happening with your {isCarrier ? 'deliveries' : 'shipments'} today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={isCarrier ? 'Active Loads' : 'Active Shipments'}
          value={stats.activeLoads}
          icon="truck"
          color="blue"
        />
        <StatCard
          title={isCarrier ? 'Pending Bids' : 'Posted Loads'}
          value={isCarrier ? stats.pendingBids : stats.postedLoads}
          icon="clock"
          color="orange"
        />
        <StatCard
          title="Completed"
          value={stats.completedLoads}
          icon="check"
          color="green"
        />
        <StatCard
          title={isCarrier ? 'Total Earnings' : 'Total Spent'}
          value={`$${(isCarrier ? stats.earnings : stats.totalSpent).toLocaleString()}`}
          icon="dollar"
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
            <CardDescription className="text-gray-400">
              Common tasks to get you started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {isCarrier ? (
              <>
                <Link href="/loads/available" className="block">
                  <Button variant="outline" className="w-full justify-start border-white/10 text-white hover:bg-white/5">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Browse Available Loads
                  </Button>
                </Link>
                <Link href="/bids" className="block">
                  <Button variant="outline" className="w-full justify-start border-white/10 text-white hover:bg-white/5">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    View My Bids
                  </Button>
                </Link>
                <Link href="/tracking" className="block">
                  <Button variant="outline" className="w-full justify-start border-white/10 text-white hover:bg-white/5">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Track Active Loads
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/loads/new" className="block">
                  <Button className="w-full justify-start">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Post a New Load
                  </Button>
                </Link>
                <Link href="/loads" className="block">
                  <Button variant="outline" className="w-full justify-start border-white/10 text-white hover:bg-white/5">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                    Manage My Loads
                  </Button>
                </Link>
                <Link href="/bids/received" className="block">
                  <Button variant="outline" className="w-full justify-start border-white/10 text-white hover:bg-white/5">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Review Bids
                  </Button>
                </Link>
              </>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Recent Activity</CardTitle>
            <CardDescription className="text-gray-400">
              Your latest updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem
                icon="check"
                title="Load #CFA-2341 delivered"
                time="2 hours ago"
                color="green"
              />
              <ActivityItem
                icon="bid"
                title={isCarrier ? 'Bid accepted on Load #CFA-2356' : 'New bid received on Load #CFA-2356'}
                time="5 hours ago"
                color="blue"
              />
              <ActivityItem
                icon="truck"
                title="Load #CFA-2349 picked up"
                time="Yesterday"
                color="orange"
              />
              <ActivityItem
                icon="dollar"
                title={isCarrier ? 'Payment received: $3,450' : 'Payment processed: $3,450'}
                time="2 days ago"
                color="purple"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'purple';
}) {
  const colors = {
    blue: 'bg-cfa-blue/20 text-cfa-blue',
    green: 'bg-cfa-green/20 text-cfa-green',
    orange: 'bg-cfa-orange/20 text-cfa-orange',
    purple: 'bg-purple-500/20 text-purple-400',
  };

  const icons: Record<string, React.ReactNode> = {
    truck: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    clock: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    check: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    dollar: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <Card className="bg-white/5 border-white/10">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
            {icons[icon]}
          </div>
        </div>
        <div className="text-3xl font-bold text-white mb-1">{value}</div>
        <div className="text-sm text-gray-400">{title}</div>
      </CardContent>
    </Card>
  );
}

function ActivityItem({
  icon,
  title,
  time,
  color,
}: {
  icon: string;
  title: string;
  time: string;
  color: 'blue' | 'green' | 'orange' | 'purple';
}) {
  const colors = {
    blue: 'bg-cfa-blue/20 text-cfa-blue',
    green: 'bg-cfa-green/20 text-cfa-green',
    orange: 'bg-cfa-orange/20 text-cfa-orange',
    purple: 'bg-purple-500/20 text-purple-400',
  };

  const icons: Record<string, React.ReactNode> = {
    check: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    bid: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    truck: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    dollar: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div className="flex items-center gap-4">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors[color]}`}>
        {icons[icon]}
      </div>
      <div className="flex-1">
        <p className="text-sm text-white">{title}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  );
}
