import clsx from "clsx";

export default function Logo({ className }: { className?: string }) {
  return (
    <h3 className={clsx("text-dark dark:text-white font-bold text-xl tracking-tight", className)}>
      Mr Lazy <span className="text-primary">Programmer</span>
    </h3>
  );
}
