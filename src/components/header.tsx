
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu, LogIn, UserPlus, LogOut, UserCircle, Home } from "lucide-react";
import Logo from "./logo";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const pathname = usePathname();
  const { user, role, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
        await logout();
        router.push('/login');
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Logout Failed",
            description: error.message,
        })
    }
  }

  const navLinks: { href: string, label: string }[] = [
  ];

  const dashboardUrl = user ? `/dashboard?role=${role}` : '/login';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              LakYota Exam
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname === link.href ? "text-foreground" : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex-1 items-center justify-center text-center hidden md:flex">
            <Link href={dashboardUrl} className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground">
                <Home className="h-4 w-4" />
                Home
            </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="font-bold">LakYota Exam</span>
                </Link>
                <div className="flex flex-col space-y-3 pt-6">
                  {navLinks.map((link) => (
                     <Link
                      key={link.href}
                      href={link.href}
                      className="text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                   {user ? (
                     <div className="border-t pt-4">
                        <Button onClick={handleLogout} variant="ghost" className="w-full justify-start px-0">
                            <LogOut className="h-4 w-4 mr-2" />
                            Logout
                        </Button>
                     </div>
                   ) : (
                    <>
                        <Link href="/login" className="flex items-center gap-2 text-foreground">
                            <LogIn className="h-4 w-4" />
                            Login
                        </Link>
                        <Link href="/register" className="flex items-center gap-2 text-foreground">
                           <UserPlus className="h-4 w-4" />
                            Register
                        </Link>
                    </>
                   )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
          
          <div className="flex items-center gap-4">
             <Link href="/" className="mr-6 flex items-center space-x-2 md:hidden">
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="font-bold">LakYota Exam</span>
            </Link>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                       <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard?role=${role}`}>
                      <UserCircle className="mr-2 h-4 w-4" />
                      <span>Dashboard (<span className="capitalize">{role}</span>)</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <nav className="hidden md:flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" /> Login
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/register">
                    <UserPlus className="mr-2 h-4 w-4" /> Register
                  </Link>
                </Button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
