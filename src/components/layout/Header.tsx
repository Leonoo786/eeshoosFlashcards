import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "../icons";

function NavLinks() {
  return (
    <>
      <a
        href="#"
        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        AI Flashcard Generator
      </a>
      <a
        href="#"
        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        AI Quiz Generator
      </a>
    </>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2">
            <Logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-bold">StudyAI</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <NavLinks />
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 p-6">
                  <a href="#" className="flex items-center gap-2">
                    <Logo className="w-8 h-8 text-primary" />
                    <span className="text-lg font-bold">StudyAI</span>
                  </a>
                  <nav className="flex flex-col gap-4">
                    <NavLinks />
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
