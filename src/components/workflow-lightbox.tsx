import { useEffect, useState, type ReactNode } from "react";
import { X, ZoomIn } from "lucide-react";

export function WorkflowImage({
  src,
  alt,
  caption,
  children,
}: {
  src: string;
  alt: string;
  caption?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in text-left"
        aria-label={`Open larger view of ${alt}`}
      >
        {children}
        <span className="pointer-events-none absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm ring-1 ring-border backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <ZoomIn className="size-4" />
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close image"
          >
            <X className="size-5" />
          </button>

          <div
            className="max-h-[90vh] w-full max-w-6xl overflow-auto rounded-2xl bg-white p-2 md:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src}
              alt={alt}
              className="w-full rounded-xl object-contain"
            />
            {caption && (
              <p className="mt-3 text-center text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
