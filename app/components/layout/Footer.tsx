'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-lg font-bold tracking-[0.25em] uppercase text-foreground">
                Jaguar
              </span>
              <br />
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted">
                F-Type R
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Engineering Performance.
              <br />
              Designed for Elegance.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-foreground">
              Explore
            </h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {['F-Type Coupé', 'F-Type Convertible', 'F-Pace', 'I-Pace'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted hover:text-foreground transition-colors duration-300 no-underline"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-foreground">
              Company
            </h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {['Heritage', 'Design Philosophy', 'Sustainability', 'Careers'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-foreground transition-colors duration-300 no-underline"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-foreground">
              Contact
            </h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {['Find a Dealer', 'Book a Test Drive', 'Configure Your Car', 'Support'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-foreground transition-colors duration-300 no-underline"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Jaguar F-Type Showcase. A portfolio project.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-muted hover:text-foreground transition-colors duration-300 no-underline"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
