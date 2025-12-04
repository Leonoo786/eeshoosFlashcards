import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, History } from "lucide-react";
import Link from "next/link";
import { Logo } from "../icons";
import { ThemeToggle } from "./ThemeToggle";
import { UserNav } from "./UserNav";
import { BackgroundCustomizer } from "./BackgroundCustomizer";

function NavLinks() {
  return (
    <>
      <Button variant="ghost" asChild>
        <Link href="/history">
          <History className="mr-2 h-4 w-4" />
          History
        </Link>
      </Button>
    </>
  );
}

export function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-bold">StudyAI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <NavLinks />
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <BackgroundCustomizer />
          <ThemeToggle />
          <UserNav />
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
                  <Link href="/" className="flex items-center gap-2">
                    <Logo className="w-8 h-8 text-primary" />
                    <span className="text-lg font-bold">StudyAI</span>
                  </Link>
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
