export default function Card({ className = "", children, as: Tag = "div" }) {
  return <Tag className={`rounded-xl border border-zinc-800 bg-zinc-900 ${className}`}>{children}</Tag>;
}

export function CardHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800 px-5 py-4 sm:px-6">
      <div>
        <h2 className="font-semibold text-zinc-50">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-zinc-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
