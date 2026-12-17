import React from 'react';

interface HITSLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'crest' | 'badge' | 'minimal';
  theme?: 'dark' | 'light' | 'auto';
  className?: string;
  showSubtitle?: boolean;
}

export const HITSLogo: React.FC<HITSLogoProps> = ({
  size = 'md',
  variant = 'full',
  theme = 'auto',
  className = '',
  showSubtitle = true,
}) => {
  // Dimensions mapping
  const sizeMap = {
    xs: { crest: 28, textScale: 'text-xs', subScale: 'text-[9px]' },
    sm: { crest: 36, textScale: 'text-sm', subScale: 'text-[10px]' },
    md: { crest: 44, textScale: 'text-base', subScale: 'text-[11px]' },
    lg: { crest: 56, textScale: 'text-xl', subScale: 'text-xs' },
    xl: { crest: 72, textScale: 'text-2xl', subScale: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  // Official HITS Emblem Vector Seal (Knowledge Is Power • Estd 1985 • Map of India)
  const OfficialCrestSVG = (
    <svg
      width={currentSize.crest}
      height={currentSize.crest}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-md transition-transform duration-300 group-hover:scale-105 select-none"
      role="img"
      aria-label="Official Hindustan Institute of Technology & Science Logo"
    >
      <defs>
        {/* Arched Text Paths for Knowledge is Power and Estd 1985 */}
        <path id="hitsKnowledgeArcReact" d="M 68 200 A 132 132 0 1 1 332 200" fill="none" />
        <path id="hitsEstdArcReact" d="M 105 200 A 95 95 0 0 0 295 200" fill="none" />

        <clipPath id="centerCircleClipReact">
          <circle cx="200" cy="200" r="68" />
        </clipPath>
      </defs>

      {/* 24-Tooth Outer Orange Cog / Gear Wheel */}
      <g transform="translate(200,200)">
        <g fill="#F37021" stroke="#D85C10" strokeWidth="1.5">
          <g transform="rotate(0)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(15)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(30)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(45)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(60)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(75)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(90)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(105)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(120)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(135)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(150)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(165)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(180)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(195)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(210)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(225)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(240)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(255)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(270)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(285)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(300)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(315)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(330)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>
          <g transform="rotate(345)"><path d="M -14,-196 L 14,-196 L 12,-168 L -12,-168 Z" /></g>

          <circle cx="0" cy="0" r="172" fill="#F37021" />
        </g>

        {/* White Laurel Leaves in circular ring */}
        <g fill="#FFFFFF">
          <g transform="rotate(-155)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-135)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-115)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-95)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-75)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-55)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          <g transform="rotate(-35)"><path d="M 0,-154 C -6,-146 0,-138 0,-138 C 0,-138 6,-146 0,-154 Z" /><path d="M -8,-150 C -14,-144 -10,-136 -10,-136 C -10,-136 -3,-142 -8,-150 Z" /></g>
          
          <g transform="rotate(155)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(135)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(115)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(95)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(75)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(55)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>
          <g transform="rotate(35)"><path d="M 0,-154 C 6,-146 0,-138 0,-138 C 0,-138 -6,-146 0,-154 Z" /><path d="M 8,-150 C 14,-144 10,-136 10,-136 C 10,-136 3,-142 8,-150 Z" /></g>

          {/* Bottom Center 4-Petal Laurel Knot Ornament */}
          <g transform="translate(0, 150)">
            <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
            <path d="M 0,-8 C -3,-5 0,-1 0,-1 C 0,-1 3,-5 0,-8 Z" />
            <path d="M 0,8 C -3,5 0,1 0,1 C 0,1 3,5 0,8 Z" />
            <path d="M -8,0 C -5,-3 -1,0 -1,0 C -1,0 -5,3 -8,0 Z" />
            <path d="M 8,0 C 5,-3 1,0 1,0 C 1,0 5,3 8,0 Z" />
          </g>
        </g>

        {/* Outer Ring Border of Green Circle */}
        <circle cx="0" cy="0" r="126" fill="#000000" />
        <circle cx="0" cy="0" r="124" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="121" fill="#008A45" />

        {/* Inner White Ring Border */}
        <circle cx="0" cy="0" r="77" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="75" fill="#F37021" />

        {/* Center Rising Sun with Horizontal White Stripes */}
        <g clipPath="url(#centerCircleClipReact)" transform="translate(-200,-200)">
          {/* Sun Rays: Horizontal White Bars */}
          <rect x="120" y="132" width="160" height="4" fill="#FFFFFF" />
          <rect x="120" y="142" width="160" height="5" fill="#FFFFFF" />
          <rect x="120" y="153" width="160" height="5.5" fill="#FFFFFF" />
          <rect x="120" y="165" width="160" height="6" fill="#FFFFFF" />
          <rect x="120" y="177" width="160" height="6.5" fill="#FFFFFF" />
          <rect x="120" y="189" width="160" height="7" fill="#FFFFFF" />

          {/* Center India Map Silhouette in Crisp White */}
          <path
            d="
              M 199 144
              C 197 146, 194 148, 194 150
              C 194 152, 192 153, 190 155
              C 188 156, 186 158, 187 160
              C 186 162, 183 163, 182 165
              C 180 168, 177 169, 176 172
              C 174 174, 172 176, 170 178
              C 168 180, 166 182, 167 185
              C 168 187, 172 188, 175 189
              C 173 192, 171 194, 173 197
              C 174 199, 177 201, 178 204
              C 179 207, 180 211, 182 215
              C 184 219, 186 224, 188 228
              C 190 233, 193 238, 195 243
              C 196 247, 198 250, 199 252
              C 200 250, 202 245, 204 240
              C 206 235, 208 230, 210 226
              C 212 222, 215 218, 218 215
              C 221 213, 224 211, 223 207
              C 221 204, 217 202, 215 200
              C 217 197, 221 195, 224 192
              C 227 190, 231 188, 235 186
              C 240 184, 245 183, 248 181
              C 249 178, 246 175, 243 173
              C 239 171, 235 170, 231 169
              C 227 168, 224 167, 220 166
              C 217 165, 214 162, 212 159
              C 210 156, 207 153, 205 150
              C 203 147, 201 144, 199 144
              Z
            "
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="0.5"
          />
        </g>
      </g>

      {/* Arched University Motto Typography: KNOWLEDGE IS POWER */}
      <text fill="#FFFFFF" fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2.6">
        <textPath href="#hitsKnowledgeArcReact" startOffset="50%" textAnchor="middle">
          KNOWLEDGE IS POWER
        </textPath>
      </text>

      {/* Arched Foundation Year: Estd 1985 */}
      <text fill="#FFFFFF" fontFamily="'Arial', 'Helvetica Neue', Arial, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">
        <textPath href="#hitsEstdArcReact" startOffset="50%" textAnchor="middle">
          Estd 1985
        </textPath>
      </text>
    </svg>
  );

  if (variant === 'crest') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {OfficialCrestSVG}
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all ${
          theme === 'dark' || theme === 'auto'
            ? 'bg-slate-900/80 border-orange-500/30 text-white shadow-lg shadow-black/20'
            : 'bg-white border-orange-500/30 text-slate-900 shadow-md'
        } ${className}`}
      >
        {OfficialCrestSVG}
        <div className="flex flex-col text-left">
          <span className="font-extrabold tracking-tight text-xs flex items-center gap-1">
            <span className="text-orange-500 font-black">HITS</span>
            <span>CHENNAI</span>
          </span>
          <span className="text-[10px] text-slate-400 font-medium leading-none">
            Deemed University
          </span>
        </div>
      </div>
    );
  }

  // Full Brand Logo with Crest + Official Typography
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {OfficialCrestSVG}

      <div className="flex flex-col text-left justify-center">
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-tight ${currentSize.textScale}`}>
            HITS <span className="text-cyan-400">AI</span>
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-[10px] font-bold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>NAAC A+</span>
          </span>
        </div>

        {showSubtitle && (
          <div className="flex flex-col">
            <span className={`font-semibold tracking-normal ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} leading-tight ${currentSize.subScale}`}>
              Hindustan Institute of Technology & Science
            </span>
            <span className={`text-[9px] ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'} hidden sm:inline-block leading-tight mt-0.5`}>
              Padur, Chennai • Official University Portal
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
