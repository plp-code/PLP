import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "The Heart | The Preloved Professional",
};

const NOTEBOOK_TEXTURE = {
  backgroundImage:
    "url('https://www.transparenttextures.com/patterns/notebook.png')",
};

const BEVEL = "shadow-[inset_1px_1px_#fff,inset_-1px_-1px_#808080]";

function RetroDialog({ children }: { children: React.ReactNode }) {
  return (
    <div className={`max-w-xl bg-[#c0c0c0] p-1 ${BEVEL}`}>
      <div
        aria-hidden="true"
        className="flex items-center justify-between bg-plp-maroon px-2 py-1 shadow-[inset_1px_1px_#dfdfdf,inset_-1px_-1px_#0a0a0a]"
      >
        <span className={`h-2.5 w-2.5 bg-[#c0c0c0] ${BEVEL}`} />
        <span className={`h-4 w-4 bg-[#c0c0c0] ${BEVEL}`} />
      </div>
      <div className="mt-1 bg-white px-5 py-5 shadow-[inset_2px_2px_#808080]">
        {children}
      </div>
    </div>
  );
}

export default function HeartPage() {
  return (
    <div className="flex min-h-screen flex-col bg-plp-parchment selection:bg-plp-lime selection:text-plp-maroon">
      <header className="-mt-16 border-b-4 border-plp-lime bg-plp-navy pt-16">
        <Container
          as="div"
          className="py-10 md:py-14"
          contentClassName="max-w-6xl"
        >
          <h1 className="font-seventies text-[48px] font-bold leading-[0.85] tracking-[-0.04em] text-white [text-shadow:3px_3px_0_rgba(0,0,0,0.35)] md:text-[64px] md:[text-shadow:5px_5px_0_rgba(0,0,0,0.35)]">
            At its Core
          </h1>
        </Container>
      </header>

      <div className="flex-1" style={NOTEBOOK_TEXTURE}>
        <Container
          as="div"
          className="py-10 md:py-14"
          contentClassName="max-w-6xl"
        >
          <article className="max-w-[80ch]">
            <h2 className="border-b border-dotted border-plp-navy/30 pb-3 font-mono text-[14px] font-semibold uppercase tracking-[0.10em] text-plp-navy md:text-[16px]">
              There&apos;s more to secondhand.
            </h2>

            <div className="mt-6 space-y-4 font-prata text-[14px] leading-7 text-plp-maroon/80 md:mt-8 md:space-y-5 md:text-[16px] md:leading-8">
              <p>
                At the price you can actually pay, secondhand can get you better
                quality than buying new. That isn&apos;t a compromise. It&apos;s
                a smarter way to shop.
              </p>

              <p>And the clothing can do something else.</p>

              <p>
                Ask a woman what she wore to a career moment that mattered, and
                you&apos;ll rarely get just a story about clothes. You&apos;ll
                hear about the room she walked into, what happened there, what
                she learned, and what she&apos;d tell the woman walking in next.
              </p>

              <p>
                Whether she&apos;s been working for three years or thirty,
                there&apos;s something to learn from her story. And something
                she might learn from yours.
              </p>
            </div>

            <div className="mt-10 md:mt-12">
              <RetroDialog>
                <p className="font-mono text-[12px] font-semibold uppercase leading-6 tracking-[0.10em] text-plp-navy md:text-[13px]">
                  The clothes get a second life. The stories get passed on.
                </p>
              </RetroDialog>
            </div>
          </article>
        </Container>
      </div>
    </div>
  );
}
