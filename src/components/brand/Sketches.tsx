// Decorative drawings share the same ink outline and print colours as the cover.
export function Orbit() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 206"
      className="w-full overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
    >
      <ellipse
        cx="150"
        cy="102"
        rx="142"
        ry="62"
        transform="rotate(-23 150 102)"
      />
      <ellipse
        cx="150"
        cy="102"
        rx="137"
        ry="76"
        transform="rotate(34 150 102)"
        strokeDasharray="5 7"
      />
      <circle cx="44" cy="185" r="12" fill="#ffda4d" stroke="#201e22" />
      <path
        d="M243 18q1 21 24 20-20 5-23 23-5-21-22-21 21-6 21-22Z"
        fill="#ffda4d"
        stroke="#201e22"
      />
      <path
        d="m104 164 20-106m-11 62c-7 38 54 23 62-21l8-41m-10 51q-4 39 23 22"
        stroke="currentColor"
        strokeWidth="23"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Blocks() {
  return (
    <svg
      viewBox="0 0 360 270"
      fill="none"
      className="w-full"
      aria-hidden
      stroke="#201e22"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="m38 201 156 61 140-64-163-50Z" fill="#201e22" />
      <path d="m39 144 78-34 79 32-77 34Z" fill="#ffda4d" />
      <path d="m39 144 80 32v62l-80-35Z" fill="#fffdf6" />
      <path d="m119 176 77-34v62l-77 34Z" fill="#9719cd" />
      <path d="m197 143 64-28 70 26-67 32Z" fill="#fffdf6" />
      <path d="m197 143 67 30v56l-67-27Z" fill="#456ff6" />
      <path d="m264 173 67-32v56l-67 32Z" fill="#ffda4d" />
      <path d="m177 8 74 33-75 35-77-35Z" fill="#fffdf6" />
      <path d="m99 41 77 35v80l-77-36Z" fill="#9719cd" />
      <path d="m176 76 75-35v77l-75 38Z" fill="#ffda4d" />
      <path
        d="m128 82-13 10 13 18m20-20 13 20-13 5m-15-3 10-28"
        stroke="white"
      />
      <path
        d="m111 174v-34m105-1v29m21-98v-49M92 31 78 23m20 99-22-10M39 135l-19-8m315 71 16 6"
        strokeDasharray="4 7"
      />
      <path d="M36 42c-20 17-16 43 16 59m-7-20 8 21-24-1M279 15q31 9 28 58m-12-13 13 15 15-20" />
      <path
        d="M51 19q5 20 23 20-20 3-23 25-3-22-23-24 20-3 23-21Z"
        fill="#ffda4d"
      />
      <path d="M210 125q-3-18 15-24l-1-29m-25 55-1-42m39 26V87M60 177l42 18m-42-7 29 13" />
      <circle cx="225" cy="76" r="5" fill="white" />
      <circle cx="198" cy="89" r="5" fill="white" />
    </svg>
  );
}

export function Plane() {
  return (
    <svg
      viewBox="0 0 350 200"
      className="w-full"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      aria-hidden
    >
      <path
        d="M5 156c56 53 142 16 99-19-28-22-52 68 80 4"
        strokeDasharray="6 10"
      />
      <path d="m110 66 221-48-69 155-54-58Z" stroke="#201e22" fill="#fffdf6" />
      <path d="m208 115-11 49 65-35 69-111Z" stroke="#201e22" fill="#201e22" />
      <path d="m197 164 35-40 99-106Z" stroke="#201e22" fill="#ffda4d" />
      <path d="m262 173-30-49 99-106Z" stroke="#201e22" fill="#a28bff" />
      <path d="m70 74-36-9m46 12L44 93m54-42L68 26" />
    </svg>
  );
}
export function CalendarSketch() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 355 260"
      className="w-full"
      stroke="#201e22"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-7 175 130)">
        <path d="m77 62 9-9h197v178l-10 9H77Z" fill="#201e22" />
        <path d="M70 52h202v176H70Z" fill="white" />
        <path d="M70 52h202v51H70Z" fill="#9719cd" />
        <path
          d="M93 73q-5-49 11-46 11 1 10 24m28 22q-6-52 10-47 11 0 11 25m28 22q-4-53 11-46 10 2 9 24m28 22q-5-51 9-46 10 2 10 24"
          strokeWidth="6"
        />
        <path
          d="M88 131h161m-161 31h161m-161 31h161m-140-80v102m39-102v102m40-102v102m38-102v102"
          strokeWidth="2"
          opacity=".32"
        />
        <path d="m98 116 21 25m-20-2 19-20m20 32 23 23m-23 0 23-24" />
        <path
          d="M164 136c-4-19 48-37 52-9 3 21-44 33-53 14-7-16 13-27 29-28"
          stroke="#456ff6"
          strokeWidth="5"
        />
        <path d="m198 194 99-79 12 15-99 79-27 11Z" fill="#ffda4d" />
        <path d="m297 115 16-12 12 14-16 13Z" fill="#e3d8fc" />
        <path d="m198 194 12 15m-22 1 6 5m13-12 94-75" />
      </g>
      <path
        d="M39 29q2 25 26 24-24 4-27 29-1-27-26-28 25-4 27-25Z"
        fill="#ffda4d"
      />
      <path d="m294 45 17-28m-8 43 30-8m-37 23 21 12M51 187l-18-3m22 15-24 12" />
    </svg>
  );
}
