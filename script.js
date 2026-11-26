const initialObjects = [
 {id:1,title:"Стул №014",category:"Мебель",condition:"Нужен ремонт",status:"available",price:0,owner:"Алина",date:"2026-11-18",story:"Старый стул из мастерской дедушки. Каркас крепкий, но покрытие давно потеряло вид.",idea:"Снять старый лак, покрасить в яркий цвет и заменить обивку.",image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80"},
 {id:2,title:"Настольная лампа",category:"Техника",condition:"Хорошее",status:"available",price:1,owner:"Марк",date:"2026-11-16",story:"Лампа работает, но не вписывается в новый интерьер. Хочется, чтобы она продолжила жить.",idea:"Добавить тканевый абажур или использовать как свет для фотосъёмки.",image:"https://images.unsplash.com/photo-1509114397022-ed7470b6b7b?auto=format&fit=crop&w=800&q=80"},
 {id:3,title:"Керамическая ваза",category:"Декор",condition:"Хорошее",status:"reserved",price:0,owner:"Соня",date:"2026-11-14",story:"Небольшая ваза ручной работы. Есть скол у основания, но она устойчиво стоит.",idea:"Превратить в подставку для кистей или сухоцветов.",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80"},
 {id:4,title:"Джинсовая куртка",category:"Одежда",condition:"Хорошее",status:"available",price:1,owner:"Илья",date:"2026-11-12",story:"Куртка почти не носилась. Размер оказался неудачным, поэтому ищет нового владельца.",idea:"Добавить нашивки, вышивку или сделать кастомную вещь.",image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80"},
 {id:5,title:"Деревянные обрезки",category:"Материалы",condition:"На детали",status:"available",price:0,owner:"Павел",date:"2026-11-10",story:"Остались после ремонта. Разные размеры, сухая древесина без обработки.",idea:"Собрать настенную полку, подставки или небольшой арт-объект.",image:"https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=800&q=80"},
 {id:6,title:"Плёночный фотоаппарат",category:"Техника",condition:"Нужен ремонт",status:"saved",price:2,owner:"Даша",date:"2026-11-08",story:"Нашёлся на антресоли. Внешне целый, работоспособность не проверена.",idea:"Восстановить для съёмки или оформить как предмет коллекции.",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"},
 {id:7,title:"Поднос из металла",category:"Декор",condition:"Хорошее",status:"available",price:0,owner:"Кирилл",date:"2026-11-05",story:"Лаконичный поднос с небольшими следами времени. Не хочется отправлять его на свалку.",idea:"Использовать как основу для настенного панно.",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"},
 {id:8,title:"Книжная полка",category:"Мебель",condition:"Нужен ремонт",status:"available",price:1,owner:"Маша",date:"2026-11-02",story:"Полка крепкая, но требует шлифовки и нового крепления.",idea:"Перекрасить и использовать для растений.",image:"https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80"}
];
const $=s=>document.querySelector(s);
const grid=$("#objectGrid"), detail=$("#detailDialog"), create=$("#createDialog");
let objects=JSON.parse(localStorage.getItem("reobject_items")||"null")||initialObjects;
let saved=JSON.parse(localStorage.getItem("reobject_saved")||"[]");
let quick="all", toastTimer;
function persist(){localStorage.setItem("reobject_items",JSON.stringify(objects));localStorage.setItem("reobject_saved",JSON.stringify(saved))}
function statusText(s){return s==="reserved"?"Забронировано":s==="saved"?"Спасено":"Ищет владельца"}
function priceText(p){return p===0?"Бесплатно":p===1?"Обмен":"Договорная"}
function render(){
 const q=$("#searchInput").value.toLowerCase().trim(),cat=$("#categoryFilter").value,st=$("#statusFilter").value,sort=$("#sortFilter").value;
 let list=objects.filter(o=>(o.title+" "+o.category+" "+o.story+" "+o.idea).toLowerCase().includes(q)&&(cat==="all"||o.category===cat)&&(st==="all"||o.status===st)&&(quick==="all"||(quick==="free"&&o.price===0)||(quick==="repair"&&o.condition==="Нужен ремонт")||(quick==="idea"&&o.idea)));
 if(sort==="old")list.sort((a,b)=>a.date.localeCompare(b.date));if(sort==="name")list.sort((a,b)=>a.title.localeCompare(b.title,"ru"));if(sort==="new")list.sort((a,b)=>b.date.localeCompare(a.date));
 $("#resultsCount").textContent=list.length;$("#statObjects").textContent=objects.length;$("#statSaved").textContent=objects.filter(o=>o.status==="saved").length;
 grid.innerHTML=list.map(o=>`<article class="object-card" data-id="${o.id}"><div class="object-image"><img src="${o.image}" alt="${esc(o.title)}" loading="lazy" onerror="this.style.opacity=0"><span class="status ${o.status}">${statusText(o.status)}</span><span class="category-tag">${o.category}</span></div><div class="card-meta"><span>${esc(o.title)}</span><span>${priceText(o.price)}</span></div><p class="card-desc">${esc(o.condition)} · ${esc(o.idea||"Ищет новое применение")}</p></article>`).join("");
 $("#emptyState").classList.toggle("hidden",list.length>0);
}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function openDetail(id){
 const o=objects.find(x=>x.id===Number(id));if(!o)return;
 $("#detailContent").innerHTML=`<div class="detail-layout"><img class="detail-photo" src="${o.image}" alt="${esc(o.title)}" onerror="this.style.opacity=0"><div class="detail-info"><p class="eyebrow">OBJECT FILE / ${String(o.id).padStart(3,"0")}</p><span class="detail-label">${o.category} · ${statusText(o.status)}</span><h2>${esc(o.title)}</h2><p>${esc(o.condition)}<br>Автор: ${esc(o.owner)}<br>Передача: ${priceText(o.price)}</p><p class="detail-story">${esc(o.story)}</p><p><b>Возможное продолжение</b><br>${esc(o.idea||"Придумай новое применение этому предмету.")}</p><div class="detail-actions">${o.status==="available"?`<button class="button button-dark" id="reserveBtn">Забронировать объект ↗</button>`:o.status==="reserved"?`<button class="button button-dark" id="releaseBtn">Отменить бронь</button>`:`<button class="button button-dark" id="reopenBtn">Вернуть в архив</button>`}<button class="button button-outline" id="saveBtn">${saved.includes(o.id)?"★ В коллекции":"☆ Сохранить"}</button></div></div></div>`;
 detail.showModal();
 $("#reserveBtn")?.addEventListener("click",()=>{o.status="reserved";persist();detail.close();render();showToast("Объект забронирован. Свяжись с автором для передачи.")});
 $("#releaseBtn")?.addEventListener("click",()=>{o.status="available";persist();detail.close();render();showToast("Бронь отменена")});
 $("#reopenBtn")?.addEventListener("click",()=>{o.status="available";persist();detail.close();render();showToast("Объект снова ищет владельца")});
 $("#saveBtn").addEventListener("click",()=>{saved.includes(o.id)?saved=saved.filter(x=>x!==o.id):saved.push(o.id);persist();$("#saveBtn").textContent=saved.includes(o.id)?"★ В коллекции":"☆ Сохранить";showToast(saved.includes(o.id)?"Добавлено в коллекцию":"Удалено из коллекции")});
}
function openCreate(){create.showModal()}
document.querySelectorAll("#openCreate,#bottomCreate,#emptyCreate").forEach(b=>b.addEventListener("click",openCreate));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
grid.addEventListener("click",e=>{const card=e.target.closest(".object-card");if(card)openDetail(card.dataset.id)});
["searchInput","categoryFilter","statusFilter","sortFilter"].forEach(id=>$("#"+id).addEventListener("input",render));
$("#quickFilters").addEventListener("click",e=>{const b=e.target.closest("[data-chip]");if(!b)return;quick=b.dataset.chip;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render()});
$("#createForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target),id=Date.now();
 const item={id,title:f.get("title").trim(),category:f.get("category"),condition:f.get("condition"),status:"available",price:Number(f.get("price")),owner:f.get("owner").trim(),date:new Date().toISOString().slice(0,10),story:f.get("story").trim(),idea:f.get("idea").trim()||"Новое применение пока не найдено.",image:"https://images.unsplash.com/photo-1494438606326-5a6f1c8b7f4d?auto=format&fit=crop&w=800&q=80"};
 objects.unshift(item);persist();e.target.reset();create.close();render();showToast("Объект добавлен в архив");$("#archive").scrollIntoView({behavior:"smooth"});
});
render();
