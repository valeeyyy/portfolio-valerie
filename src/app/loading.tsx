export default function Loading() {
  return (
    <div className="grid min-h-[80vh] place-items-center">
      <div className="flex flex-col items-center gap-5">
        <span className="size-12 animate-spin rounded-full border-[3px] border-tint/10 border-t-accent" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-mauve">Loading</p>
      </div>
    </div>
  );
}
