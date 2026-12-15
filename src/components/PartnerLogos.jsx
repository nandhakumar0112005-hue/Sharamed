export const PARTNER_LIST = [
  { id: 'nabp', name: 'NABP Accredited Digital Pharmacy', width: 178, height: 150 },
  { id: 'ncqa', name: 'NCQA Certified HEDIS Measures', width: 162, height: 162 },
  { id: 'bbb', name: 'BBB Accredited Business', width: 214, height: 84 },
  { id: 'asop', name: 'ASOP Global Alliance for Safe Online Pharmacies', width: 224, height: 54 },
  { id: 'candid', name: 'Candid Platinum Transparency 2024', width: 158, height: 158 },
  { id: 'western-union', name: 'Western Union', width: 214, height: 58 },
  { id: 'ups', name: 'UPS Express', width: 132, height: 158 },
  { id: 'usps', name: 'United States Postal Service', width: 170, height: 142 },
  { id: 'moneygram', name: 'MoneyGram', width: 176, height: 136 },
  { id: 'dhl', name: 'DHL Express', width: 224, height: 48 }
];

export default function PartnerSvgLogo({ id, name }) {
  switch (id) {
    case 'nabp':
      return (
        <svg viewBox="0 0 220 190" role="img" aria-label={name} style={svgStyle(178, 150)}>
          <rect x="3" y="3" width="214" height="184" rx="2" fill="#ffffff" stroke="#5b6670" strokeWidth="2.5" />
          {/* Bowl of Hygieia Circular Crest */}
          <g transform="translate(110, 56)">
            <circle cx="0" cy="0" r="36" fill="none" stroke="#e4002b" strokeWidth="4.2" />
            {/* Chalice Cup & Stem */}
            <path
              d="M-16,-14 H16 L10,-4 H-10 Z M-2,-4 V23 M-7,23 H7"
              fill="#e4002b"
              stroke="#e4002b"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Stylized Serpent S-Curve */}
            <path
              d="M-10,-21 C-12,-31 12,-31 14,-18 C16,-5 -14,-1 -14,13 C-14,26 11,28 15,15 C18,6 10,-2 2,-3"
              fill="none"
              stroke="#e4002b"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <text x="38" y="34" fontSize="8.5" fontWeight="700" fill="#5b6670" fontFamily="Arial, sans-serif">
              TM
            </text>
          </g>
          {/* NABP Wordmark */}
          <text
            x="110"
            y="129"
            textAnchor="middle"
            fontSize="36"
            fontWeight="800"
            letterSpacing="1"
            fill="#e4002b"
            fontFamily="Poppins, Arial, sans-serif"
          >
            NABP
          </text>
          <text
            x="110"
            y="150"
            textAnchor="middle"
            fontSize="14.5"
            fontWeight="700"
            fill="#e4002b"
            fontFamily="Poppins, Arial, sans-serif"
          >
            Accredited
          </text>
          <text
            x="110"
            y="170"
            textAnchor="middle"
            fontSize="15.5"
            fontWeight="500"
            fill="#5b6670"
            fontFamily="Rubik, Arial, sans-serif"
          >
            Digital Pharmacy
          </text>
        </svg>
      );

    case 'ncqa':
      return (
        <svg viewBox="0 0 220 220" role="img" aria-label={name} style={svgStyle(162, 162)}>
          <defs>
            <path id="ncqa-top-arc" d="M 38,110 A 72,72 0 0,1 182,110" />
          </defs>
          {/* Outer Ring + Slate Teal Circle */}
          <circle cx="110" cy="110" r="98" fill="#3a6d8c" stroke="#adc4d4" strokeWidth="5.5" />
          {/* Inner White Circle with Terracotta Rim */}
          <circle cx="110" cy="112" r="51" fill="#ffffff" stroke="#c74a38" strokeWidth="4.5" />
          {/* Curved CERTIFIED Title */}
          <text
            fill="#ffffff"
            fontSize="19.5"
            fontWeight="700"
            letterSpacing="4.5"
            fontFamily="Poppins, Arial, sans-serif"
          >
            <textPath href="#ncqa-top-arc" startOffset="50%" textAnchor="middle">
              CERTIFIED
            </textPath>
          </text>
          {/* NCQA Center Letters */}
          <text x="110" y="121" textAnchor="middle" fontSize="29" fontWeight="600" fontFamily="Poppins, Arial, sans-serif">
            <tspan fill="#3a6d8c">NC</tspan>
            <tspan fill="#c74a38" fontWeight="800">Q</tspan>
            <tspan fill="#3a6d8c">A</tspan>
          </text>
          {/* Horizontal White Banner Ribbon */}
          <rect x="4" y="128" width="212" height="36" fill="#ffffff" />
          <line x1="4" y1="128" x2="216" y2="128" stroke="#3a6d8c" strokeWidth="2.8" />
          <line x1="12" y1="164" x2="208" y2="164" stroke="#3a6d8c" strokeWidth="2.8" />
          <text
            x="110"
            y="152"
            textAnchor="middle"
            fontSize="16"
            fontWeight="700"
            letterSpacing="1.6"
            fill="#c74a38"
            fontFamily="Poppins, Arial, sans-serif"
          >
            HEDIS® MEASURES
          </text>
        </svg>
      );

    case 'bbb':
      return (
        <svg viewBox="0 0 280 106" role="img" aria-label={name} style={svgStyle(214, 84)}>
          <rect x="2" y="2" width="276" height="102" rx="10" fill="#ffffff" stroke="#085f79" strokeWidth="2.6" />
          <path d="M 92,2 H 268 Q 278,2 278,12 V 94 Q 278,104 268,104 H 92 Z" fill="#085f79" />
          {/* BBB Torch & Flame Mark */}
          <g fill="#085f79" transform="translate(47, 10)">
            <path d="M2,0 C11,10 18,16 17,28 C16,36 10,41 3,47 C5,39 3,34 -5,28 C-11,23 -12,13 2,0 Z" />
            <path d="M-9,29 C-2,34 3,40 1,50 C-4,46 -13,42 -13,34 C-13,31 -11,30 -9,29 Z" />
            <rect x="-17" y="54" width="34" height="4.5" />
            <path d="M-13,59 H13 L9,66 H-9 Z" />
          </g>
          <text
            x="47"
            y="95"
            textAnchor="middle"
            fontSize="24"
            fontWeight="800"
            letterSpacing="1"
            fill="#085f79"
            fontFamily="Poppins, Arial, sans-serif"
          >
            BBB
          </text>
          <circle cx="80" cy="92" r="2.2" fill="none" stroke="#085f79" strokeWidth="0.9" />
          {/* Right Text */}
          <text
            x="185"
            y="49"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            letterSpacing="0.8"
            fill="#ffffff"
            fontFamily="Poppins, Arial, sans-serif"
          >
            ACCREDITED
          </text>
          <text
            x="185"
            y="78"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            letterSpacing="1"
            fill="#ffffff"
            fontFamily="Poppins, Arial, sans-serif"
          >
            BUSINESS
          </text>
        </svg>
      );

    case 'asop':
      return (
        <svg viewBox="0 0 340 66" role="img" aria-label={name} style={svgStyle(224, 54)}>
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fontSize="33"
            fontWeight="600"
            letterSpacing="1.5"
            fill="#0d354d"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            ASOP
          </text>
          <text
            x="64"
            y="53"
            textAnchor="middle"
            fontSize="15.5"
            fontWeight="500"
            letterSpacing="2"
            fill="#0d354d"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            GLOBAL
          </text>
          <line x1="126" y1="6" x2="126" y2="60" stroke="#0d354d" strokeWidth="2.2" />
          <text
            x="138"
            y="29"
            fontSize="17"
            fontWeight="500"
            letterSpacing="0.7"
            fill="#0d354d"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            ALLIANCE FOR SAFE
          </text>
          <text
            x="138"
            y="52"
            fontSize="17"
            fontWeight="500"
            letterSpacing="0.7"
            fill="#0d354d"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            ONLINE PHARMACIES
          </text>
        </svg>
      );

    case 'candid':
      return (
        <svg viewBox="0 0 220 220" role="img" aria-label={name} style={svgStyle(158, 158)}>
          <rect x="6" y="6" width="208" height="208" fill="#ffffff" stroke="#98b4c4" strokeWidth="12" />
          <rect x="14.5" y="14.5" width="191" height="191" fill="none" stroke="#ffffff" strokeWidth="2.2" />
          <rect x="19.5" y="19.5" width="181" height="181" fill="none" stroke="#98b4c4" strokeWidth="2.5" />
          <text x="34" y="62" fontSize="22" fontWeight="400" fill="#111111" fontFamily="Poppins, Arial, sans-serif">
            Platinum
          </text>
          <text x="34" y="90" fontSize="22" fontWeight="400" fill="#111111" fontFamily="Poppins, Arial, sans-serif">
            Transparency
          </text>
          <text x="34" y="122" fontSize="26" fontWeight="700" fill="#111111" fontFamily="Georgia, serif">
            2024
          </text>
          <text x="34" y="176" fontSize="30" fontWeight="800" fill="#000000" fontFamily="Poppins, Arial, sans-serif">
            Candid.
          </text>
        </svg>
      );

    case 'western-union':
      return (
        <svg viewBox="0 0 290 76" role="img" aria-label={name} style={svgStyle(214, 58)}>
          {/* Iconic Slanted Yellow W Emblem */}
          <g fill="#ffdd00" transform="translate(8, 10)">
            <polygon points="0,0 16,0 36,56 21,56" />
            <polygon points="24,0 40,0 60,56 44,56" />
            <path d="M51,0 H78 L63,46 Q59,56 50,56 L36,16 Q42,0 51,0 Z" />
          </g>
          <text x="98" y="34" fontSize="27" fontWeight="700" fill="#111111" fontFamily="Poppins, Arial, sans-serif">
            Western
          </text>
          <text x="98" y="61" fontSize="27" fontWeight="700" fill="#111111" fontFamily="Poppins, Arial, sans-serif">
            Union
          </text>
        </svg>
      );

    case 'ups':
      return (
        <svg viewBox="0 0 190 220" role="img" aria-label={name} style={svgStyle(132, 158)}>
          {/* UPS Shield Outer Gold Border & Brown Body */}
          <path
            d="M20,24 Q95,2 170,24 V134 C170,174 134,198 95,210 C56,198 20,174 20,134 Z"
            fill="#351c15"
            stroke="#ffb500"
            strokeWidth="6"
          />
          {/* Top Golden Highlight Crest */}
          <path
            d="M23,26 Q95,5 167,26 V46 Q100,26 23,78 Z"
            fill="#ffb500"
          />
          <text
            x="95"
            y="148"
            textAnchor="middle"
            fontSize="74"
            fontWeight="800"
            letterSpacing="-2"
            fill="#ffb500"
            fontFamily="Poppins, Arial, sans-serif"
          >
            ups
          </text>
          <text x="155" y="210" fontSize="14" fontWeight="700" fill="#ffb500" fontFamily="Arial, sans-serif">
            ®
          </text>
        </svg>
      );

    case 'usps':
      return (
        <svg viewBox="0 0 240 190" role="img" aria-label={name} style={svgStyle(170, 142)}>
          {/* Slanted Blue Eagle Box */}
          <g transform="translate(14, 8)">
            <polygon points="28,0 212,0 184,118 0,118" fill="#004b87" />
            {/* White Stylized Eagle Silhouette */}
            <path
              d="M28,2 L145,28 C166,33 176,41 174,51 C172,62 152,66 130,68 L2,116 L46,84 L82,68 L74,40 L122,40 C138,40 148,43 152,47 C157,41 144,34 122,31 L28,2 Z"
              fill="#ffffff"
            />
            <polygon points="104,49 162,49 159,56 106,56" fill="#004b87" />
          </g>
          <text
            x="114"
            y="153"
            textAnchor="middle"
            fontSize="18.5"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="0.6"
            fill="#004b87"
            fontFamily="Poppins, Arial, sans-serif"
          >
            UNITED STATES
          </text>
          <line x1="22" y1="158" x2="206" y2="158" stroke="#d22630" strokeWidth="2.2" />
          <text
            x="114"
            y="179"
            textAnchor="middle"
            fontSize="18.5"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="0.5"
            fill="#004b87"
            fontFamily="Poppins, Arial, sans-serif"
          >
            POSTAL SERVICE®
          </text>
        </svg>
      );

    case 'moneygram':
      return (
        <svg viewBox="0 0 240 180" role="img" aria-label={name} style={svgStyle(176, 136)}>
          {/* Red Circle + Curved White Arrow */}
          <circle cx="120" cy="68" r="56" fill="#e42420" />
          <path
            d="M110,16 C78,24 64,58 76,84 C88,108 118,107 146,96 L154,70 L124,70"
            fill="none"
            stroke="#ffffff"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="132,54 156,70 138,94"
            fill="none"
            stroke="#ffffff"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wordmark */}
          <text
            x="118"
            y="162"
            textAnchor="middle"
            fontSize="31"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="-0.8"
            fill="#111111"
            fontFamily="Poppins, Arial, sans-serif"
          >
            MoneyGram.
          </text>
          <text x="218" y="160" fontSize="10" fontWeight="700" fill="#111111" fontFamily="Arial, sans-serif">
            ®
          </text>
        </svg>
      );

    case 'dhl':
      return (
        <svg viewBox="0 0 320 64" role="img" aria-label={name} style={svgStyle(224, 48)}>
          {/* Left Speed Bars */}
          <g fill="#d40511">
            <rect x="6" y="37" width="46" height="4.2" />
            <rect x="2" y="44" width="48" height="4.2" />
            <rect x="0" y="51" width="46" height="4.2" />
            {/* Right Speed Bars */}
            <rect x="266" y="37" width="52" height="4.2" />
            <rect x="262" y="44" width="54" height="4.2" />
            <rect x="258" y="51" width="54" height="4.2" />
          </g>
          {/* Italic Geometric DHL Letters */}
          <g transform="skewX(-20) translate(16, 0)" fill="#d40511">
            {/* D */}
            <path d="M58,10 H108 C126,10 130,30 118,55 H46 L52,41 H98 C105,41 108,24 98,24 H64 L58,10 Z" />
            <polygon points="56,28 84,28 79,38 51,38" />
            {/* H */}
            <polygon points="134,10 156,10 144,55 122,55" />
            <polygon points="172,10 194,10 182,55 160,55" />
            <polygon points="142,27 176,27 173,37 139,37" />
            {/* L */}
            <polygon points="204,10 226,10 214,41 258,41 252,55 192,55" />
          </g>
          {/* Signature Horizontal Speed Cut Across Bottom Half */}
          <rect x="46" y="34" width="230" height="3.2" fill="#ffffff" />
        </svg>
      );

    default:
      return null;
  }
}

function svgStyle(w, h) {
  return {
    width: '100%',
    maxWidth: w,
    height: 'auto',
    maxHeight: h,
    display: 'block',
    overflow: 'visible'
  };
}
