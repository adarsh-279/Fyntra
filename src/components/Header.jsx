"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { LayoutDashboard, PenBox } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-200/60 bg-white/70 backdrop-blur-sm">
      <nav className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/">
          <Image
            src="/logo.png"
            alt="FYNTRA logo"
            width={200}
            height={60}
            priority
            className="h-24 w-auto object-contain invert"
          />
        </Link>

        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <SignInButton forceRedirectUrl="/dashboard">
              <Button
                variant="outline"
                className="rounded-full border-neutral-300"
              >
                Login
              </Button>
            </SignInButton>

            <SignUpButton forceRedirectUrl="/dashboard">
              <Button className="rounded-full bg-black hover:bg-neutral-800 text-white">
                Sign Up
              </Button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="rounded-full border-neutral-300"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>

            <Link href="/transaction/create">
              <Button className="rounded-full bg-black hover:bg-neutral-700 text-white">
                <PenBox className="h-4 w-4" />
                <span className="hidden md:inline">Add Transaction</span>
              </Button>
            </Link>

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </Show>
        </div>
      </nav>
    </header>
  );
};

export default Header;
