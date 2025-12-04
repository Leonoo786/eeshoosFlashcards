import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "../icons";
import { ThemeToggle } from "./ThemeToggle";

function NavLinks() {
  return (
    <>
      <a
        href="#"
        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        Home
      </a>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors outline-none">
          Revision <ChevronDown className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Revision Topic 1</DropdownMenuItem>
          <DropdownMenuItem>Revision Topic 2</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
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
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors outline-none">
          More <ChevronDown className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>About Us</DropdownMenuItem>
          <DropdownMenuItem>Contact</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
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
          <div className="hidden md:flex items-center gap-2">
            <Button>+ Create</Button>
            <Button variant="ghost">Login</Button>
            <Button variant="outline">Sign Up</Button>
          </div>
          <ThemeToggle />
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
                  <div className="flex flex-col gap-2">
                    <Button>+ Create</Button>
                    <Button variant="ghost">Login</Button>
                    <Button variant="outline">Sign Up</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}