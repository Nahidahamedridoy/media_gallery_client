"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Code2, Mail, Phone } from "lucide-react";
import {
  fadeUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

function FacebookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const PHOTOGRAPHER_SOCIALS: {
  label: string;
  sublabel: string;
  href: string;
  icon: React.ReactNode;
}[] = [
    {
      label: "Facebook",
      sublabel: "Profile",
      href: "https://www.facebook.com/share/1McThPd1ow/",
      icon: <FacebookIcon />,
    },
    {
      label: "Instagram",
      sublabel: "Personal",
      href: "https://www.instagram.com/iam_anikkk?knvt=eG51YmNxbnZsZHFv",
      icon: <InstagramIcon />,
    },
    {
      label: "Instagram",
      sublabel: "Professional",
      href: "https://www.instagram.com/shotsby_anikkk?gwpx=MTN5ZmI3YW82dGJoNg==",
      icon: <Camera size={16} strokeWidth={1.5} aria-hidden="true" />,
    },
    {
      label: "LinkedIn",
      sublabel: "Profile",
      href: "https://www.linkedin.com/in/nazmul-islam-khan-anik-6a24a3451/",
      icon: <LinkedinIcon />,
    },
  ];

const PHOTOGRAPHER_PHONES = ["01303845528", "01410145528"] as const;
const PHOTOGRAPHER_EMAIL = "khananik1920@gmail.com";

const DEVELOPER_LINKS: {
  label: string;
  href: string;
  icon: React.ReactNode;
  external: boolean;
}[] = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nahid-ahamed-ridoy/",
      icon: <LinkedinIcon />,
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/Nahidahamedridoy",
      icon: <GithubIcon />,
      external: true,
    },
    {
      label: "nahidahamedridoy@gmail.com",
      href: "mailto:nahidahamedridoy@gmail.com",
      icon: <Mail size={14} strokeWidth={1.5} aria-hidden="true" />,
      external: false,
    },
  ];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-editorial scroll-mt-20 border-b border-border bg-surface-elevated/45"
    >
      <div className="container-editorial space-y-12 md:space-y-16">
        {/* Top Editorial Profile & Contact Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photographer Profile & Socials */}
          <motion.div
            variants={slideInLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              <p className="editorial-eyebrow">Photographer &amp; Curator</p>
            </div>

            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl">
              Nazmul Islam{" "}
              <span className="italic text-accent">Khan Anik</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground-muted sm:text-base">
              Shotsby_anikkk is the personal photographic archive of Nazmul
              Islam Khan Anik&mdash;a curated exhibition of still photographs
              and visual stories.
            </p>

            {/* Social Profiles */}
            <div className="mt-8">
              <p className="editorial-eyebrow mb-3.5">Social Profiles</p>
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="grid gap-3 sm:grid-cols-2"
              >
                {PHOTOGRAPHER_SOCIALS.map((item) => (
                  <motion.a
                    key={`${item.label}-${item.sublabel}`}
                    variants={staggerItemVariants}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className="group flex min-h-[56px] items-center justify-between gap-3 border border-border bg-surface px-4 py-3 transition-colors hover:border-accent"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-background text-foreground-muted transition-colors group-hover:border-accent group-hover:text-accent">
                        {item.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                        <span className="block font-mono text-[0.625rem] tracking-[0.14em] text-foreground-subtle uppercase">
                          {item.sublabel}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="shrink-0 text-foreground-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Direct Contact Card */}
          <motion.div
            variants={slideInRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <div className="surface-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="editorial-eyebrow mb-2">Direct Contact</p>
                <h3 className="font-serif text-3xl text-foreground">
                  Inquiries &amp; Commissions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  Reach out directly by phone or email for print inquiries,
                  collaborations, or exhibition details.
                </p>

                <div className="mt-7 space-y-3">
                  {PHOTOGRAPHER_PHONES.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="group flex min-h-[48px] items-center justify-between gap-3 border border-border bg-background px-4 py-3 transition-colors hover:border-accent"
                    >
                      <span className="flex items-center gap-3">
                        <Phone
                          size={15}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-accent"
                        />
                        <span className="font-mono text-sm tracking-wide text-foreground">
                          {phone}
                        </span>
                      </span>
                      <span className="font-mono text-[0.625rem] tracking-[0.16em] text-foreground-subtle uppercase group-hover:text-accent">
                        Call
                      </span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${PHOTOGRAPHER_EMAIL}`}
                    className="group flex min-h-[48px] items-center justify-between gap-3 border border-border bg-background px-4 py-3 transition-colors hover:border-accent"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Mail
                        size={15}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 text-accent"
                      />
                      <span className="truncate text-sm text-foreground">
                        {PHOTOGRAPHER_EMAIL}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[0.625rem] tracking-[0.16em] text-foreground-subtle uppercase group-hover:text-accent">
                      Email
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-7 border-t border-border pt-4">
                <p className="font-mono text-[0.65rem] tracking-[0.16em] text-foreground-subtle uppercase">
                  Shotsby_anikkk &middot; Personal Media Archive
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Separate Developer Credit */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="border-t border-border pt-8"
        >
          <div className="flex flex-col gap-5 border border-border bg-surface p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-accent"
              >
                <Code2 size={16} strokeWidth={1.5} />
              </span>
              <div>
                <p className="editorial-eyebrow mb-1">
                  Website Design &amp; Development
                </p>
                <p className="font-serif text-xl text-foreground">
                  Nahid Ahamed Ridoy
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {DEVELOPER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group inline-flex min-h-[42px] items-center gap-2 border border-border bg-background px-3.5 py-2 text-xs text-foreground-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  <span className="text-accent">{link.icon}</span>
                  <span>{link.label}</span>
                  {link.external && (
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-foreground-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
