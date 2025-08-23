import { Sprout, Signal } from "lucide-react";

interface HeaderProps {
  showLogo?: boolean;
  title?: string;
}

const Header = ({ showLogo = true, title }: HeaderProps) => {
  return (
    <header className="bg-gradient-primary shadow-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {showLogo && (
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Sprout className="h-8 w-8 text-accent-light" />
                <Signal className="h-4 w-4 text-primary-foreground absolute -top-1 -right-1" />
              </div>
              <div className="text-primary-foreground">
                <h1 className="text-xl font-heading font-bold tracking-tight">
                  Digital Agriculture Advisor
                </h1>
                <p className="text-xs text-primary-foreground/80">
                  Government of India Initiative
                </p>
              </div>
            </div>
          )}
          
          {title && !showLogo && (
            <h1 className="text-xl font-heading font-semibold text-primary-foreground">
              {title}
            </h1>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;