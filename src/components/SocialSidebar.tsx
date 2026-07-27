"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";
import { FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiCredly, SiGithub } from "react-icons/si";
import { FiGlobe, FiMail } from "react-icons/fi";

// ─── Types ────────────────────────────────────────────────────────────────────

type Props = {
  urls?: {
    github?: string;
    linkedin?: string;
    leetcode?: string;
    portfolio?: string;
    email?: string;
    credly?: string;
    blog?: string;
  };
};

// ─── Link definitions ─────────────────────────────────────────────────────────

const buildLinks = (urls: Props["urls"] = {}) => [
  {
    href: urls.github,
    label: "GitHub",
    Icon: SiGithub,
    color: "text-black dark:text-white",
  },
  {
    href: urls.linkedin,
    label: "LinkedIn",
    Icon: FaLinkedin,
    color: "text-[#0A66C2]",
  },
  {
    href: urls.leetcode,
    label: "LeetCode",
    Icon: SiLeetcode,
    color: "text-[#FFA116]",
  },
  {
    href: urls.credly || "https://www.credly.com/users/stellar2703",
    label: "Credly",
    Icon: SiCredly,
    color: "text-[#FF6B00]",
  },
  {
    href: urls.blog || urls.portfolio,
    label: "Portfolio",
    Icon: FiGlobe,
    color: "text-violet-600 dark:text-violet-400",
  },
  {
    href: `mailto:${urls.email}`,
    label: "Email",
    Icon: FiMail,
    color: "text-[#EA4335]",
  },
].filter(
  (l) => l.href && l.href !== "mailto:" && l.href !== "mailto:undefined"
);
// ─── Component ────────────────────────────────────────────────────────────────

export function SocialSidebar({ urls = {} }: Props) {
  const links = buildLinks(urls);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const zones = ["tech-marquee", "site-footer"];
    const active = new Set<string>();

    const observers = zones.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          active.add(id);
        } else {
          active.delete(id);
        }
        setVisible(active.size === 0);
      }, { threshold: 0.05 });
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach(o => o?.disconnect());
  }, []);

  if (!links.length) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="social-sidebar"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
        >
         <div
  className="
    flex flex-col gap-2 p-1
    rounded-2xl
    bg-background
    border border-white/10 dark:border-white/5
    shadow-lg
    backdrop-blur-md
  "
>
            {links.map(({ href, label, Icon, color }) => (
              <Link
                key={label}
                href={href!}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
               className={cn(
  "group relative flex items-center justify-center",
  "w-10 h-10 rounded-full",
  "bg-transparent",
  "transition-all duration-200 ease-out",
  "hover:scale-110",
  color
)}
              >
                <Icon className={cn("w-[18px] h-[18px] flex-shrink-0 fill-current", color)} />

                {/* Tooltip — explicit neutral colors, never inherits parent hover */}
                <span className="absolute left-full ml-3 px-2.5 py-1 bg-gray-900 text-white text-[11px] font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap shadow-lg z-10">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SocialSidebar;