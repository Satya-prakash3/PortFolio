export default function Stack() {
  return (
    <svg className="stack" viewBox="0 0 540 500" aria-hidden="true">
      <defs>
        <linearGradient id="face" x2="1" y2="1">
          <stop stopColor="#246373" />
          <stop offset=".55" stopColor="#12384a" />
          <stop offset="1" stopColor="#0d1e32" />
        </linearGradient>
        <linearGradient id="side">
          {["#164553", "#0b192b", "#205766", "#0a1b2c", "#143043"].map(
            (c, i) => (
              <stop key={i} offset={i / 4} stopColor={c} />
            ),
          )}
        </linearGradient>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <pattern id="grid" width="60" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 16 30 0 60 16 30 32Z"
            fill="none"
            stroke="#5acfcf"
            opacity=".15"
          />
        </pattern>
        <path
          id="lid"
          d="M116 164 Q104 157 116 150 L257 75 Q270 68 283 75 L424 150 Q436 157 424 164 L283 239 Q270 246 257 239Z"
        />
      </defs>
      <rect width="540" height="500" fill="url(#grid)" />
      {[0, 180].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 270 250)`}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${30 * i} ${-16 * i})`}>
              <path
                d="M180 320 90 368V400L30 432"
                fill="none"
                stroke="#309b9e"
              />
              <circle cx="30" cy="432" r="4" fill="#60ffea" />
            </g>
          ))}
        </g>
      ))}
      <g className="float">
        {[166, 83, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`} stroke="#4ccac6">
            <use
              href="#lid"
              y="52"
              fill="#00ebdd"
              filter="url(#glow)"
              opacity=".55"
            />
            <path
              fill="url(#side)"
              d="M110 157v39q0 6 7 10l140 75q13 7 26 0l140-75q7-4 7-10v-39Z"
            />
            <use href="#lid" y="6" fill="#58ffee" filter="url(#glow)" />
            <use
              href="#lid"
              fill="url(#face)"
              stroke="#91fff4"
              strokeWidth="2"
            />
            <use
              href="#lid"
              transform="translate(27 15.7) scale(.9)"
              fill="url(#grid)"
              opacity=".5"
            />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={136 + i * 12}
                cy={196 + i * 6.4}
                r="3"
                fill="#83ffeb"
              />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={`M${340 + i * 6} ${231 - i * 3.2}v12`}
                strokeWidth="3"
                opacity=".65"
              />
            ))}
          </g>
        ))}
        <g
          transform="matrix(1 .53 -1 .53 270 157)"
          fill="none"
          stroke="#9ffff4"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-21-16 -38 0 -21 16M21-16 38 0 21 16M7-24 -7 24" />
        </g>
      </g>
    </svg>
  );
}
