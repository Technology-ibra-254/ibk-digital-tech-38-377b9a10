import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StoreHeaderProps {
  showBack?: boolean;
}

const StoreHeader = (_props: StoreHeaderProps) => (
  <header className="fixed inset-x-0 top-0 z-[300] border-b border-border bg-background text-foreground">
    <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:h-16 md:px-8">
      <Link to="/store" className="text-lg font-semibold hover:text-primary">iBK Store</Link>
      <nav aria-label="Store navigation" className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm" className="hidden rounded-sm sm:inline-flex">
          <Link to="/store"><Search /> Browse</Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="rounded-sm">
          <Link to="/"><Home /> <span>Home</span></Link>
        </Button>
      </nav>
    </div>
  </header>
);

export default StoreHeader;