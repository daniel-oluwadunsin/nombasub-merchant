import { RiErrorWarningLine } from "react-icons/ri";

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;

  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-100">
      <RiErrorWarningLine className="mt-0.5 size-5 shrink-0 text-red-500 dark:text-red-300" aria-hidden />
      <span>{message}</span>
    </div>
  );
}
