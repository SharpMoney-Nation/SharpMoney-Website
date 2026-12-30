// The static prerender of /join/complete and the dynamic loader's placeholder:
// the "setting up" screen a person sees for a moment after a finished join.
export function JoinSkeleton({ children }: { children?: React.ReactNode }) {
  return (
    <main className="jc">
      {children ?? (
        <>
          <span className="dot" aria-hidden="true" />
          <span role="status">Setting up your free account&hellip; taking you to the tool.</span>
        </>
      )}
    </main>
  );
}
