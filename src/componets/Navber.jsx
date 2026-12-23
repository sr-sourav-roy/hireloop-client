"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  // console.log("data use client", session, "use pending", isPending);
  const user = session?.user;

  const handleSignOut = async () => {
    await signOut();
  };

  const navLinks = [
    {
      label: "Browse Jobs",
      href: "/jobs",
    },
    {
      label: "Company",
      href: "/companies",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#17151b]/95 backdrop-blur-lg">
      <header className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo - Left */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-blue-500">hire</span>
          <span className="text-orange-500">loop</span>
        </Link>

        {/* Right Side Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {/* Navigation Links */}
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-gray-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Vertical Divider */}
          <div className="h-7 w-px bg-white/20" />

          {/* Sign In */}
          {user ? (
            <>
              {user.name}!
              <Button onClick={handleSignOut} variant="ghost">
                Sig Out
              </Button>
            </>
          ) : (
            <Link
              href="/auth/signup"
              className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
            >
              Sign In
            </Link>
          )}

          {/* Get Started */}
          <Link
            href="/signup"
            className="rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:scale-105"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#17151b] px-5 py-5 md:hidden"
        >
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-gray-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-violet-400"
            >
              Sign In
            </Link>

            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
