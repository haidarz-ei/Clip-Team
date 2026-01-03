import { useAuth } from "@/hooks/use-auth";
import { useMySubscription } from "@/hooks/use-subscriptions";
import { useClips } from "@/hooks/use-clips";
import { 
  BarChart, 
  Activity, 
  Users, 
  Film,
  ArrowUpRight 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipCard } from "@/components/ClipCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: subscription } = useMySubscription();
  const { data: recentClips, isLoading } = useClips();

  // Redirect to login if not authenticated handled by Auth wrapper in App

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Welcome back, {user?.username}</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your content today.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/upload">
            <Button className="bg-primary text-white shadow-lg shadow-primary/25">
              <Film className="w-4 h-4 mr-2" />
              Upload Clip
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Clips" 
          value={isLoading ? "..." : recentClips?.length.toString() || "0"} 
          icon={<Film className="w-4 h-4 text-primary" />}
          trend="+12% from last month"
        />
        <StatCard 
          title="Downloads" 
          value="1,234" 
          icon={<ArrowUpRight className="w-4 h-4 text-green-500" />}
          trend="+5% from last month"
        />
        <StatCard 
          title="Active Plan" 
          value={subscription?.plan || "Free"} 
          icon={<Activity className="w-4 h-4 text-blue-500" />}
          trend={subscription?.status === 'active' ? 'Active' : 'No plan'}
        />
        <StatCard 
          title="Credits Left" 
          value="450" 
          icon={<Users className="w-4 h-4 text-purple-500" />}
          trend="Expires in 12 days"
        />
      </div>

      {/* Recent Clips */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold font-display">Recent Uploads</h2>
          <Link href="/library">
            <Button variant="link" className="text-primary hover:text-primary/80">View all</Button>
          </Link>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video bg-white/5 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recentClips?.slice(0, 4).map((clip) => (
              <ClipCard key={clip.id} clip={clip} />
            ))}
            {recentClips?.length === 0 && (
              <div className="col-span-full py-12 text-center text-muted-foreground bg-white/5 rounded-xl border border-dashed border-white/10">
                <Film className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No clips found. Start uploading to see them here.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
  return (
    <Card className="bg-card/50 backdrop-blur border-white/5 hover:border-white/10 transition-all">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-display">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{trend}</p>
      </CardContent>
    </Card>
  );
}
