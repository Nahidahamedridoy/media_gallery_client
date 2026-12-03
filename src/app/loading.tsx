import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 py-20">
      <Spinner size="lg" />
      <p className="editorial-eyebrow">Loading Archive</p>
    </div>
  );
}
