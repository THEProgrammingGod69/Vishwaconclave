import Link from "next/link"
import { Instagram, Linkedin, Twitter, Youtube, ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-background/60 backdrop-blur-md py-12 px-4 sm:px-6 lg:px-8 scroll-mt-24 md:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand + Tagline + Social */}
          <div className="flex flex-col gap-4">
            <Link href="#home" aria-label="Go to top" className="inline-flex items-center gap-3">
              <img src="/images/vc-logo.png" alt="Vishwa Conclave logo" className="h-9 w-9 rounded-sm" />
              <span className="text-base font-semibold tracking-wide">Vishwa Conclave</span>
            </Link>
            <p className="text-sm text-muted-foreground">Thoughts begin here.</p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/vishwaconclave?igsh=MWV4d3VrNGd6bm1nZQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://x.com/vishwaconclave?s=11"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="X (Twitter)"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">X (Twitter)</span>
              </a>
              <a
                href="https://youtube.com/@vishwaconclave1448?si=kcy8wq7UMFbpl-fw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </a>
              <a
                href="https://www.linkedin.com/company/vishwaconclave/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-3">Quick links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#domains" className="text-muted-foreground hover:text-primary transition-colors">
                  Domains
                </Link>
              </li>
              <li>
                <Link href="#why-vc" className="text-muted-foreground hover:text-primary transition-colors">
                  Why VC?
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold tracking-wide mb-3">Contact</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Collaborations, speakers, or partnerships—reach out to the team.
            </p>
            <a
              href="https://www.linkedin.com/company/vishwaconclave/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Connect on LinkedIn
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 md:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Vishwa Conclave. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">Made with care by the Vishwa Conclave team.</p>
        </div>
      </div>
    </footer>
  )
}
