import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

/**
 * const [toast, notify] = useToast();
 * notify("Saved!") ... then render {toast} anywhere in your page.
 */
export function useToast(duration = 3000) {
  const [t, setT] = useState(null);
  const timer = useRef();

  const notify = useCallback((message, tone = "success") => {
    clearTimeout(timer.current);
    setT({ message, tone, id: Date.now() });
    timer.current = setTimeout(() => setT(null), duration);
  }, [duration]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const node = (
    <div aria-live="polite" className="pointer-events-none fixed left-4 right-4 top-20 z-[80] flex justify-end">
      {t && (
        <div key={t.id} role="status" className="toast-in pointer-events-auto flex items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 shadow-2xl shadow-black/50">
          {t.tone === "success"
            ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            : <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />}
          {t.message}
        </div>
      )}
    </div>
  );
  return [node, notify];
}
