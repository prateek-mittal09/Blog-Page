interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 px-6 py-16 text-center"
    >
      <p className="text-sm font-medium text-gray-800">Couldn&apos;t load this blog.</p>
      <p className="text-xs text-brand-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 rounded-full bg-brand-blue px-5 py-2 text-sm font-medium text-white active:opacity-80"
      >
        Try again
      </button>
    </div>
  );
}
