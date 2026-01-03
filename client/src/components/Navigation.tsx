import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { 
  LayoutDashboard, 
  Film, 
  Upload, 
  CreditCard, 
  LogOut, 
  LogIn,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navigation() {
  const [location] = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const NavItems = () => (
    <>
      <div className="flex flex-col md:flex-row gap-2 md:gap-6 md:items-center">
        <Link href="/" className="text-xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 tracking-tighter hover:opacity-80 transition-opacity">
          ClipTeam
        </Link>
        
        {isAuthenticated && (
          <>
            <NavItem href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active={location === "/dashboard"} />
            <NavItem href="/library" icon={<Film className="w-4 h-4" />} label="Library" active={location === "/library"} />
            <NavItem href="/upload" icon={<Upload className="w-4 h-4" />} label="Upload" active={location === "/upload"} />
            <NavItem href="/subscription" icon={<CreditCard className="w-4 h-4" />} label="Plans" active={location === "/subscription"} />
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:items-center mt-8 md:mt-0">
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden md:inline-block">
              {user?.username}
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => logout()}
              className="text-muted-foreground hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        ) : (
          <Link href="/auth">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/25">
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
          </Link>
        )}
      </div>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Desktop Nav */}
        <div className="hidden md:flex w-full justify-between items-center">
          <NavItems />
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex w-full justify-between items-center">
          <Link href="/" className="text-xl font-bold font-display tracking-tighter">
            ClipTeam
          </Link>
          
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background border-l border-white/10">
              <div className="flex flex-col h-full py-6">
                <NavItems />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link href={href}>
      <div className={`
        flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${active 
          ? "bg-white/10 text-white shadow-sm" 
          : "text-muted-foreground hover:text-white hover:bg-white/5"}
      `}>
        {icon}
        {label}
      </div>
    </Link>
  );
}
