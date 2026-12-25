import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";

/**
 * Loading screen, shown when the site is opened or refreshed (not when moving between pages).
 * The eight pieces of the m fill in with real progress: page, fonts, then the opening images.
 * It runs before the app does and always lets go after about 5 seconds. Without JavaScript it never appears.
 */
const run = `(function(w,d){
var h=d.documentElement,l=d.getElementById("loader");if(!h.classList.contains("is-loading")||!l)return;
var p=l.querySelectorAll("[data-fill]"),t0=Date.now(),shown=0,done=false,parts={dom:0,font:0,load:0},seq=0;
function goal(){var s=(parts.dom*2+parts.font*2+parts.load*3)/7;return seq?s*.4+w.__seq.ready/seq*.6:s}
function end(){if(done)return;done=true;h.classList.add("is-opening");h.classList.remove("is-loading");w.dispatchEvent(new Event("site:open"));setTimeout(function(){h.classList.remove("is-opening")},800)}
d.addEventListener("DOMContentLoaded",function(){parts.dom=1;
var s=d.querySelector("[data-seq]");
if(s&&h.classList.contains("live")){var n=+s.dataset.seq,small=innerWidth<1024,q=w.__seq={ready:0,small:small,frames:[]},first=[],i;
for(i=0;i<n;i+=4)first.push(i);if((n-1)%4)first.push(n-1);seq=first.length;
q.get=function(i,cb){if(q.frames[i])return;var m=new Image();q.frames[i]=m;m.decoding="async";m.onload=m.onerror=function(){m.ok=m.naturalWidth>0;cb&&cb()};m.src="/hero/"+(small?"s":"l")+("0"+i).slice(-2)+".webp"};
first.forEach(function(i){q.get(i,function(){q.ready++})})}});
if(d.fonts)d.fonts.ready.then(function(){parts.font=1});else parts.font=1;
if(d.readyState==="complete")parts.load=1;else w.addEventListener("load",function(){parts.load=1});
var tick=setInterval(function(){var age=Date.now()-t0,g=age>4000?1:Math.min(goal(),age/900);
shown+=Math.max(0,g-shown)*.45;if(g>=1&&shown>.96)shown=1;
for(var i=0;i<p.length;i++)p[i].classList.toggle("on",shown*8>i+.4);
l.setAttribute("aria-valuenow",Math.round(shown*100));
if(shown===1){clearInterval(tick);setTimeout(end,320)}},50);
})(window,document)`.replace(/\n/g, "");

const { width, height, pieces } = PICTURES.m;
/** Built from the ground up, like anything that has to stand. */
const ORDER = [...PIECE_IDS].sort((a, b) => pieces[b][1] - pieces[a][1] || pieces[a][0] - pieces[b][0]);

export function Loader() {
  return (
    <>
      <div id="loader" role="progressbar" aria-label="Loading Mirasynt" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} suppressHydrationWarning>
        <svg viewBox={`${-width / 2 - 2} ${-height / 2 - 2} ${width + 4} ${height + 4}`} aria-hidden="true">
          {ORDER.map((id) => {
            const [x, y, r] = pieces[id];
            const shape = { d: PATHS[PIECES[id].shape], transform: `translate(${x} ${y}) rotate(${r})` };
            return (
              <g key={id}>
                <path {...shape} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1" />
                <path {...shape} data-fill="" fill={PIECES[id].color} suppressHydrationWarning />
              </g>
            );
          })}
        </svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: run }} />
    </>
  );
}
