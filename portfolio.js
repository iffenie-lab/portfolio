const siteRoot = new URL(".", document.currentScript.src).pathname.replace(/\/$/, "");
if(document.body.classList.contains("home-page")){
 const hash=location.hash.slice(1);
 const pages={about:"/about/",leadership:"/leadership/",contact:"/contact/",work:"/work/"};
 const project=["insky","bosch","spydercheckr","lexis-ai","excellerator","lego-education","ef","wavecon","office-printers"];
 const target=Object.hasOwn(pages,hash)?pages[hash]:project.includes(hash)||hash.startsWith("project=")?"/work/":null;
 if(target)location.replace(siteRoot+target+location.search+(target==="/work/"&&hash!=="work"?location.hash:""));
}
const filters = document.querySelectorAll("[data-filter]");
function filterBy(value){
 for(const button of filters) button.setAttribute("aria-pressed",String(button.dataset.filter===value));
 for(const item of document.querySelectorAll("[data-category]")) item.hidden=value!=="all" && !item.dataset.category.split(" ").includes(value);
}
filters.forEach(button=>button.onclick=()=>filterBy(button.dataset.filter));
function route(){
 const key=location.hash.slice(1);
 const slug=key.startsWith("project=")?new URLSearchParams(key).get("project"):key;
 const card=[...document.querySelectorAll("#projects .card")].find(a=>a.pathname===siteRoot+"/work/"+slug+"/");
 if(card) location.replace(card.pathname+location.search);
}
addEventListener("hashchange",route);
route();
if (new URLSearchParams(location.search).get("review") === "1") {
  const bar = document.createElement("aside");
  bar.id = "review-bar";
  bar.innerHTML = '<button id="pick" aria-pressed="false">Comment</button><button id="list">Notes</button>';
  const editor = document.createElement("dialog");
  editor.id = "review-editor";
  editor.innerHTML = '<strong></strong><textarea rows="5" aria-label="Feedback"></textarea><div role="status"></div><button id="done"></button> <button id="cancel">Close</button>';
  const css = document.createElement("style");
  css.textContent = `
  #review-bar{position:fixed;bottom:12px;right:12px;z-index:9999;background:white;border-radius:24px;box-shadow:0 2px 14px #0003;padding:4px;display:flex}
  #review-bar button,#review-editor button{background:#171717;color:white;padding:10px 14px;border:0;border-radius:20px;font:14px Arial;cursor:pointer}
  #review-bar button+button{background:white;color:#111}
  #review-bar button[aria-pressed=true]{background:#155bc0}
  [data-review-hover]{outline:3px solid #4285ff!important;outline-offset:-3px;cursor:crosshair!important}
  #review-editor{margin:auto;width:min(92vw,430px);height:auto;background:white;color:#151515;border:0;border-radius:14px;padding:22px;font:16px/1.5 Arial}
  #review-editor::backdrop{background:#0006}
  #review-editor textarea{display:block;width:100%;margin:14px 0;font:16px/1.4 Arial;padding:10px;color:#111;background:white}
  #review-editor div{font-size:14px;margin-bottom:12px}`;
  document.head.append(css);
  document.body.append(bar,editor);
  const pick=bar.firstElementChild, list=bar.lastElementChild, field=editor.querySelector("textarea"), done=editor.querySelector("#done"), status=editor.querySelector("div");
  const notes=[];
  let choosing=false, marked=null, label="";
  document.body.append(bar);
  function mark(node){
    if(marked) marked.removeAttribute("data-review-hover");
    marked=node;
    if(node) node.setAttribute("data-review-hover","");
  }
  function toggle(on){
    choosing=on;
    pick.textContent=on?"Cancel selection":"Comment";
    pick.setAttribute("aria-pressed",String(on));
    mark(null);
  }
  function openEditor(name){
    label=name;
    editor.querySelector("strong").textContent=name||"Review notes";
    field.readOnly=!name;
    field.value=name?"":notes.join("\n\n");
    field.placeholder=name?"What would you change?":"Choose Comment, then select an element.";
    done.textContent=name?"Add note":"Copy notes";
    done.disabled=!name&&!notes.length;
    status.textContent="Notes last until you reload. Copy and paste them into ChatGPT.";
    editor.showModal();field.focus();
  }
  pick.onclick=()=>toggle(!choosing);
  list.onclick=()=>{toggle(false);openEditor("")};
  editor.querySelector("#cancel").onclick=()=>editor.close();
  done.onclick=async()=>{
    if(label){
      if(!field.value.trim()){field.focus();return}
      notes.push(label+" — "+field.value.trim());
      list.textContent="Notes ("+notes.length+")";
      editor.close();
    }else{
      field.select();
      try{await navigator.clipboard.writeText(field.value);status.textContent="Copied. Paste into ChatGPT."}
      catch{status.textContent="Select and copy the notes, then paste into ChatGPT."}
    }
  };
  function target(e){
    if(!choosing||editor.open||bar.contains(e.target))return null;
    return e.target.closest(".card,a,button,img,h1,h2,h3,p,small,figcaption,.hero,section,footer,header");
  }
  document.addEventListener("pointerover",e=>{if(choosing)mark(target(e))},true);
  document.addEventListener("click",e=>{
    const node=target(e);if(!node)return;
    e.preventDefault();e.stopImmediatePropagation();toggle(false);
    const name=node.matches(".hero")?"Cover photo":node.dataset.project||node.getAttribute("aria-label")||node.alt||node.textContent.trim().replace(/\s+/g," ").slice(0,70)||node.tagName;
    openEditor((node.closest("article")?.id || "Portfolio")+" · "+name);
  },true);
  document.addEventListener("keydown",e=>{if(choosing&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();toggle(false)}},true);
}

const roll = document.querySelector(".roll");
if (roll) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  setInterval(async () => {
    if (document.hidden || reduced.matches || roll.classList.contains("moving")) return;
    const slot = roll.parentElement;
    const first = roll.firstElementChild;
    roll.classList.add("moving");
    const width = node => node.getBoundingClientRect().width + "px";
    const timing = {duration:480, easing:"cubic-bezier(.55,0,.25,1)"};
    const slide = roll.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],timing);
    const resize = slot.animate([{width:width(first)},{width:width(first.nextElementSibling)}],timing);
    await Promise.all([slide.finished,resize.finished]);
    roll.append(first);
    roll.classList.remove("moving");
  },2500);
}

const backToTop = document.createElement("button");
backToTop.type = "button";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.innerHTML = '<svg width="28" height="40" viewBox="0 0 28 40" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 37V4M3 15L14 4L25 15"/></svg>';
function updateTopArrow() {
  backToTop.classList.toggle("is-visible", window.scrollY >= Math.min(400, window.innerHeight / 2));
}
updateTopArrow();
document.body.append(backToTop);
window.addEventListener("scroll", updateTopArrow, {passive:true});
window.addEventListener("resize", updateTopArrow);
window.addEventListener("pageshow", updateTopArrow);
backToTop.addEventListener("click", () => {
  document.querySelector(".wordmark")?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:"auto"});
});

if (document.body.classList.contains('home-page')) {
  const story = document.getElementById('story');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame;
  const stop = () => cancelAnimationFrame(frame);
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate']) {
    window.addEventListener(event, stop, {passive: true});
  }
  for (const link of document.querySelectorAll('a[href="#story"]')) {
    link.addEventListener('click', event => {
      if (!story || reducedMotion.matches || event.defaultPrevented ||
          event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      stop();
      const start = window.scrollY;
      const distance = story.getBoundingClientRect().top;
      const begin = performance.now();
      if (location.hash !== '#story') history.pushState(null, '', '#story');
      function move(now) {
        const t = Math.min(1, Math.max(0, (now - begin) / 1200));
        const eased = t * t * (3 - 2 * t);
        window.scrollTo({top: start + distance * eased, behavior: 'instant'});
        if (t < 1) frame = requestAnimationFrame(move);
        else story.focus({preventScroll: true});
      }
      frame = requestAnimationFrame(move);
    });
  }
}

// Show feedback only when a visible image takes long enough to notice.
(() => {
  const timers = new WeakMap();
  const clear = el => {
    clearTimeout(timers.get(el));
    el.classList.remove('image-pending');
  };
  function watch(el, source = el) {
    clear(el);
    if (source.complete) return;
    const done = () => {
      source.removeEventListener('load', done);
      source.removeEventListener('error', done);
      clear(el);
    };
    source.addEventListener('load', done);
    source.addEventListener('error', done);
    timers.set(el, setTimeout(() => {
      if (!source.complete) el.classList.add('image-pending');
    }, 180));
  }
  const visible = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      visible.unobserve(entry.target);
      watch(entry.target);
    }
  });
  for (const img of document.images) {
    if (img.closest('.project-viewer')) {
      new MutationObserver(() => watch(img)).observe(img, {attributes:true, attributeFilter:['src']});
    } else if (!img.complete) visible.observe(img);
  }
  for (const section of document.querySelectorAll('.hero, .fusion-story')) {
    const match = getComputedStyle(section).backgroundImage.match(/^url\(["']?([^"')]+)/);
    if (!match) continue;
    const probe = new Image();
    probe.src = match[1];
    watch(section, probe);
  }
})();
