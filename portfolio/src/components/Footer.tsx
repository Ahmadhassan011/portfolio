"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-[var(--border)] text-[var(--text-2)] text-[0.9375rem]">
      <div className="max-w-[var(--wrap)] mx-auto px-6 flex items-center justify-center text-center">
        <p>&copy; {year} Ahmad Hassan</p>
      </div>
    </footer>
  );
}
