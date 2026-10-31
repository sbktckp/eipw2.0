export default function Wheel({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href="#wheel" />
    </svg>
  );
}
