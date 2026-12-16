import * as Dialog from "@radix-ui/react-dialog";
import type { CaseStudy } from "@/lib/portfolio";

export function CaseDrawer({
  study,
  onClose,
}: {
  study: CaseStudy | undefined;
  onClose: () => void;
}) {
  return (
    <Dialog.Root open={!!study} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[760px] flex-col border-l border-border bg-background font-mono outline-hidden data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right">
          {study && (
            <>
              <div className="flex items-center justify-between border-b border-border px-5 py-3 text-[12.5px] sm:px-10 sm:py-5">
                <span className="text-accent">{study.index} /</span>
                <Dialog.Close className="-mr-2 rounded-[var(--radius)] px-2 py-2 outline-hidden focus-visible:ring-1 focus-visible:ring-ring text-muted-foreground transition-colors hover:text-accent">
                  [close · esc]
                </Dialog.Close>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-16 sm:px-10">
                <Dialog.Title className="pt-6 font-serif text-[30px] sm:pt-8 sm:text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[44px]">
                  {study.title}
                  {study.domain && (
                    <span className="ml-2 font-mono text-[15px] tracking-normal text-muted-foreground">
                      {study.domain}
                    </span>
                  )}
                </Dialog.Title>
                <Dialog.Description className="mt-4 max-w-[52ch] text-[13.5px] leading-[1.75] text-muted-foreground">
                  {study.summary}
                </Dialog.Description>
                {study.stack.length > 0 && (
                  <p className="mt-4 text-[12px] text-muted-foreground">
                    {study.stack.join(" / ")}
                  </p>
                )}
                <div className="mt-8 border-t border-foreground pt-6 text-[12.5px]">
                  <a
                    href={study.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                  >
                    {study.domain ?? study.url} ↗
                  </a>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
