// Konark-wheel symbol, rendered once and referenced everywhere with <Wheel />.
export default function WheelSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="wheel" viewBox="0 0 200 200">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="100" cy="100" r="96" />
            <circle cx="100" cy="100" r="88" strokeDasharray="2 5" strokeWidth="3" />
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="22" />
            <circle cx="100" cy="100" r="9" fill="currentColor" />
            <g id="spokes">
              <path d="M100 78V30M100 122v48M78 100H30M122 100h48" />
              <path d="M84.4 84.4 50.5 50.5M115.6 115.6l33.9 33.9M84.4 115.6l-33.9 33.9M115.6 84.4l33.9-33.9" />
            </g>
            <g transform="rotate(22.5 100 100)">
              <use href="#spokes" />
            </g>
            <g strokeWidth="1.6">
              <circle cx="100" cy="46" r="6" />
              <circle cx="100" cy="154" r="6" />
              <circle cx="46" cy="100" r="6" />
              <circle cx="154" cy="100" r="6" />
              <circle cx="61.8" cy="61.8" r="6" />
              <circle cx="138.2" cy="138.2" r="6" />
              <circle cx="61.8" cy="138.2" r="6" />
              <circle cx="138.2" cy="61.8" r="6" />
            </g>
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
