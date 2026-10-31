"use client";

export default function BackToTop() {
  return (
    <button
      type="button"
      className="to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <span aria-hidden="true">↑</span> Top
    </button>
  );
}
