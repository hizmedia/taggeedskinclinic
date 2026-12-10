"use client";

export default function Spotlight({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--spot-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div onMouseMove={onMove} className={`spotlight ${className}`}>
      <span className="spotlight-glow" aria-hidden />
      {children}
    </div>
  );
}
