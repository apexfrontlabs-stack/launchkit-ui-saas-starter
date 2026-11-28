const sizes = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", xl: "h-20 w-20 text-2xl" };
const gradients = [
  "from-brand-400 to-fuchsia-500", "from-sky-400 to-brand-500", "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500", "from-pink-400 to-rose-500", "from-cyan-400 to-blue-500",
];

/** CSS initials avatar. Gradient is picked deterministically from the name. */
export default function Avatar({ name, size = "md", className = "" }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const g = gradients[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % gradients.length];
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-bold text-white ${g} ${sizes[size]} ${className}`}>
      {initials}
    </span>
  );
}
