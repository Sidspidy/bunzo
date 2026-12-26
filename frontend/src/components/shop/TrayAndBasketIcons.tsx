export function FoodTrayIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle steam wisps */}
      <path
        d="M25 14C25 11.5 27.5 11.5 27.5 9"
        stroke="#F47B35"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 12C32 9 34.5 9 34.5 6"
        stroke="#D94C36"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M39 14C39 11.5 41.5 11.5 41.5 9"
        stroke="#F47B35"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Cloche top knob */}
      <circle cx="32" cy="18" r="3" fill="#F47B35" />
      {/* Cloche dome */}
      <path
        d="M14 33C14 23.0589 22.0589 18 32 18C41.9411 18 50 23.0589 50 33H14Z"
        fill="#33251F"
      />
      <path
        d="M20 29C21.5 24 26 21.5 31 21"
        stroke="#FFF7EB"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Warm wooden serving tray base */}
      <rect x="6" y="33" width="52" height="7" rx="3.5" fill="#F47B35" />
      <rect x="10" y="40" width="44" height="3.5" rx="1.75" fill="#C9591D" />
    </svg>
  );
}

export function GroceryBasketIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cute leafy sprout peeking out */}
      <path
        d="M22 21C22 14 27 11 31 15C28 19 25 21 22 21Z"
        fill="#7DA76C"
      />
      <circle cx="38" cy="18" r="5" fill="#D94C36" />
      <circle cx="44" cy="19" r="3.5" fill="#F47B35" />
      {/* Basket handles */}
      <path
        d="M20 23L26 9"
        stroke="#33251F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M44 23L38 9"
        stroke="#33251F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Basket top rim */}
      <rect x="8" y="21" width="48" height="6" rx="3" fill="#5F884E" />
      {/* Basket woven body */}
      <path
        d="M12 27H52L47.5 45C46.9 47.2 44.9 48.5 42.6 48.5H21.4C19.1 48.5 17.1 47.2 16.5 45L12 27Z"
        fill="#7DA76C"
      />
      {/* Vertical slats */}
      <rect x="21" y="31" width="3" height="12" rx="1.5" fill="#FFF7EB" fillOpacity="0.65" />
      <rect x="30.5" y="31" width="3" height="12" rx="1.5" fill="#FFF7EB" fillOpacity="0.65" />
      <rect x="40" y="31" width="3" height="12" rx="1.5" fill="#FFF7EB" fillOpacity="0.65" />
    </svg>
  );
}
