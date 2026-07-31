export default function BlogSkeleton() {
  return (
    <div className="animate-pulse px-4 py-4" aria-busy="true" aria-label="Loading blog">
      <div className="mb-3 h-3 w-32 rounded bg-gray-200" />
      <div className="mb-2 h-6 w-full rounded bg-gray-200" />
      <div className="mb-4 h-6 w-2/3 rounded bg-gray-200" />
      <div className="mb-2 h-4 w-full rounded bg-gray-200" />
      <div className="mb-4 h-4 w-1/2 rounded bg-gray-200" />
      <div className="mb-4 flex gap-3">
        <div className="h-9 w-9 rounded-full bg-gray-200" />
        <div className="h-9 w-9 rounded-full bg-gray-200" />
      </div>
    
      <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
    </div>
  );
}
