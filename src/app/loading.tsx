export default function Loading() {
  return (
    <div className="grid min-h-[80vh] place-items-center">
      <div className="flex flex-col items-center gap-6">
        <div className="relative size-16">
          <span className="bg-accent-gradient absolute inset-0 animate-spin rounded-full [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-3px))]" />
          <span className="absolute inset-3 animate-pulse rounded-full bg-fuchsia-500/30 blur-md" />
        </div>
        <p className="text-sm uppercase tracking-[0.3em] text-mauve/75">Loading</p>
      </div>
    </div>
  );
}
