import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";

/**
 * Loading screen: the eight pieces drop into the m as the page gets ready. It shows when the site is opened or
 * refreshed, and between pages (components/layout/enhancer.tsx starts it there).
 *
 * It is plain script so that it runs before the app does. It always lets go by itself, and without JavaScript it
 * never appears. window.__loader: `start` covers the page, `arrived` says that the next page is in place.
 */
const script = `(function(w,d){
var h=d.documentElement,l=d.getElementById("loader");if(!l)return;
var pieces=l.querySelectorAll("[data-fill]"),timer=0,close=0,arrived=true;
function on(){return h.classList.contains("is-loading")}
function tableReady(){var e=d.querySelector("[data-stage],[data-table]");
return !e||!h.classList.contains("motion")||e.classList.contains("has-table")||e.hasAttribute("data-flat")||(e.hasAttribute("data-stage")&&!h.classList.contains("live"))}
function draw(v){for(var i=0;i<pieces.length;i++)pieces[i].classList.toggle("on",v*8>i+.4);l.setAttribute("aria-valuenow",Math.round(v*100))}
function open(){h.classList.add("is-opening");h.classList.remove("is-loading","is-covering");w.dispatchEvent(new Event("site:open"));close=setTimeout(function(){h.classList.remove("is-opening")},800)}
function run(goal,least,most){var t0=Date.now(),v=0;clearInterval(timer);timer=setInterval(function(){
var age=Date.now()-t0,g=age>most?1:Math.min(goal(),age/least);v+=Math.max(0,g-v)*.5;if(g>=1&&v>.95)v=1;draw(v);
if(v===1){clearInterval(timer);setTimeout(open,300)}},40)}
["wheel","touchmove"].forEach(function(n){w.addEventListener(n,function(e){if(on())e.preventDefault()},{passive:false})});
w.__loader={busy:on,arrived:function(){arrived=true},start:function(now){clearTimeout(close);arrived=false;draw(0);
h.classList.remove("is-opening");h.classList.add("is-loading");if(!now)h.classList.add("is-covering");
run(function(){return arrived?(tableReady()?1:.7):.4},600,6000)}};
if(on()){var dom=0,font=0,load=0;
d.addEventListener("DOMContentLoaded",function(){dom=1});
if(d.fonts)d.fonts.ready.then(function(){font=1});else font=1;
if(d.readyState==="complete")load=1;else w.addEventListener("load",function(){load=1});
run(function(){return dom*.25+font*.2+load*.25+(dom&&tableReady()?.3:0)},900,4200)}
})(window,document)`.replace(/\n/g, "");

const { width, height, pieces } = PICTURES.m;
/** The bottom pieces land first. */
const ORDER = [...PIECE_IDS].sort((a, b) => pieces[b][1] - pieces[a][1] || pieces[a][0] - pieces[b][0]);

export function Loader() {
  return (
    <>
      <div id="loader" role="progressbar" aria-label="Loading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} suppressHydrationWarning>
        <svg viewBox={`${-width / 2 - 2} ${-height / 2 - 2} ${width + 4} ${height + 4}`} aria-hidden="true">
          {ORDER.map((id) => {
            const [x, y, r] = pieces[id];
            const shape = { d: PATHS[PIECES[id].shape], transform: `translate(${x} ${y}) rotate(${r})` };
            return (
              <g key={id}>
                <path {...shape} fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1" />
                <g data-fill="" suppressHydrationWarning>
                  <path {...shape} fill={PIECES[id].color} />
                </g>
              </g>
            );
          })}
        </svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
