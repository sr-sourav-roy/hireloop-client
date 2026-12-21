import Link from "next/link";
// import { Facebook, Linkedin, Pinterest } from "@gravity-ui/icons";
import { LogoFacebook, LogoGithub, LogoLinkedin } from "@gravity-ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* TOP SECTION */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* LEFT SECTION */}
          <div className="flex flex-col justify-between space-y-8">
            {/* Logo */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center text-2xl font-extrabold tracking-tight"
              >
                <span className="text-blue-500">hire</span>
                <span className="text-orange-500">loop</span>
              </Link>

              {/* Description */}
              <p className="mt-5 max-w-xs text-sm leading-8 text-gray-400">
                The AI-native career platform. Built for people who take their
                work seriously.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-violet-600 hover:text-white"
              >
                <LogoFacebook size={20} />
              </Link>

              <Link
                href="https://pinterest.com"
                target="_blank"
                aria-label="Pinterest"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-violet-600 hover:text-white"
              >
                <LogoGithub size={20} />
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-violet-600 hover:text-white"
              >
                <LogoLinkedin size={20} />
              </Link>
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-6 text-sm font-semibold text-violet-400">
              Product
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/jobs" className="transition hover:text-white">
                  Job discovery.
                  
                </Link>
              </li>

              <li>
                <Link href="/worker-ai" className="transition hover:text-white">
                  Worker AI
                </Link>
              </li>

              <li>
                <Link href="/companies" className="transition hover:text-white">
                  Companies
                </Link>
              </li>

              <li>
                <Link
                  href="/salary-data"
                  className="transition hover:text-white"
                >
                  Salary data
                </Link>
              </li>
            </ul>
          </div>

          {/* NAVIGATIONS */}
          <div>
            <h3 className="mb-6 text-sm font-semibold text-violet-400">
              Navigations
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/help" className="transition hover:text-white">
                  Help center
                </Link>
              </li>

              <li>
                <Link
                  href="/career-library"
                  className="transition hover:text-white"
                >
                  Career library
                </Link>
              </li>

              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="mb-6 text-sm font-semibold text-violet-400">
              Resources
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  href="/brand-guideline"
                  className="transition hover:text-white"
                >
                  Brand Guideline
                </Link>
              </li>

              <li>
                <Link href="/newsroom" className="transition hover:text-white">
                  Newsroom
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-16 border-t border-white/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            {/* Copyright */}
            <p className="text-center text-xs text-gray-500 md:text-left">
              {/* Copyright {new Date().getFullYear()} © HireLoop. All rights */}
              reserved.
            </p>

            {/* Programming Hero */}
            <p className="text-xs text-gray-500">Programming Hero</p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500">
              <Link href="/terms" className="transition hover:text-white">
                Terms &amp; Policy
              </Link>

              <Link href="/privacy" className="transition hover:text-white">
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
