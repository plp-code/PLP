import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Display } from "@/components/ui/Typography";

const linkClass =
  "group inline-flex items-center gap-2.5 border-b border-plp-maroon/30 pb-1.5 font-prata text-[11px] font-semibold uppercase tracking-[0.12em] text-plp-maroon transition-colors hover:border-plp-maroon";

interface ComingSoonProps {
  title?: string;
  subtitle?: string;
  backHref?: string;
  description?: boolean;
}

export default function ComingSoon({
  title = "Coming soon.",
  subtitle,
  backHref = "/",
  description = true,
}: ComingSoonProps) {
  return (
    <div className="flex w-full flex-col items-center py-32 text-center md:py-40">
      <div className="flex max-w-5xl flex-col items-center">
        {subtitle && (
          <Display
            as="h2"
            className="mt-3 capitalize text-balance text-5xl leading-tight tracking-[-0.015em] text-plp-maroon md:text-6xl"
          >
            {subtitle}
          </Display>
        )}
        <Display
          as="h1"
          className="mt-2 capitalize text-balance text-[clamp(3.75rem,10vw,8rem)] leading-[0.84] tracking-[-0.04em] text-plp-maroon"
        >
          {title}
        </Display>

        {description ? (
          <p className="mt-5 max-w-2xl text-pretty font-prata text-[14px] leading-5 text-plp-maroon/65 sm:text-[15px] sm:leading-6">
            We&apos;re putting together new ways to experience The Preloved
            Professional.
            <span className="block">
              Contact us at{" "}
              <span className="underline">plp@theprelovedprofessional.com</span>{" "}
              for inquiries.
            </span>
          </p>
        ) : (
          <p className="mb-4 mt-8 font-prata text-[16px] text-plp-maroon/65 sm:text-[18px]">
            A limited number of personal wardrobe projects each season, sourced
            and built around you.
            <br />
            Interested? Contact us at{" "}
            <span className="underline">plp@theprelovedprofessional.com</span>.
          </p>
        )}

        <div className="mt-7 flex flex-row items-center gap-4 sm:gap-8">
          <Link href={backHref} className={linkClass}>
            <ArrowLeft
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back home
          </Link>

          <Link href="/#memo" className={linkClass}>
            Read the memo
            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
