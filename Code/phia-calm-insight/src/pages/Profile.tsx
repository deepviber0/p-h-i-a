import { User, Watch, Settings, Shield, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Profile = () => {
  const profileSections = [
    {
      icon: Watch,
      title: "Connected Device",
      description: "Fitbit Charge 5",
      action: "Manage",
    },
    {
      icon: Settings,
      title: "Health Preferences",
      description: "Goals, units, and notifications",
      action: "Edit",
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Data sharing and permissions",
      action: "Review",
    },
    {
      icon: HelpCircle,
      title: "Help & Support",
      description: "FAQs and contact support",
      action: "View",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-6">
      {/* Profile Header */}
      <Card className="p-8 shadow-soft animate-fade-in-up">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-calm flex items-center justify-center">
            <User className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-semibold mb-2">Umar</h1>
            <p className="text-muted-foreground mb-4">Member since January 2025</p>
            <Button variant="outline" className="rounded-2xl">
              Edit Profile
            </Button>
          </div>
        </div>
      </Card>

      {/* Profile Sections */}
      <div className="grid gap-4">
        {profileSections.map((section, index) => (
          <Card
            key={section.title}
            className="p-6 shadow-soft hover:shadow-glow transition-smooth animate-fade-in-up cursor-pointer group"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-smooth">
                  <section.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">{section.title}</h3>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
              </div>
              <Button variant="ghost" className="rounded-2xl">
                {section.action}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center py-8 animate-fade-in-up" style={{ animationDelay: "500ms" }}>
        <p className="text-sm text-muted-foreground mb-4">
          PHIA respects your privacy and keeps your data secure
        </p>
        <p className="text-xs text-muted-foreground">
          Version 1.0.0 • Made with care
        </p>
      </div>
    </div>
  );
};

export default Profile;
