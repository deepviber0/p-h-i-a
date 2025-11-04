import { Outlet, NavLink } from "react-router-dom";
import { Heart, Home, Sparkles, TrendingUp, User, MessageCircle } from "lucide-react";

const Navigation = () => {
  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/insights", icon: Sparkles, label: "Insights" },
    { to: "/chat", icon: MessageCircle, label: "Chat" },
    { to: "/trends", icon: TrendingUp, label: "Trends" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-soft md:top-0 md:bottom-auto z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary animate-pulse-gentle" fill="currentColor" />
            <span className="text-xl font-semibold">PHIA</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center justify-around w-full md:justify-center md:gap-8 md:w-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-xl transition-smooth ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs md:text-sm font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>

          {/* Tagline (Desktop only) */}
          <div className="hidden md:block text-xs text-muted-foreground italic">
            Where data meets empathy.
          </div>
        </div>
      </div>
    </nav>
  );
};

export default function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-0 pb-20 md:pt-24 md:pb-8">
        <Outlet />
      </main>
    </div>
  );
}
