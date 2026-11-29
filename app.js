const ITEMS = [
{id:"fireproof-mantle",name:"Fireproof Mantle",ru:"Огнеупорная накидка",category:"Сосуды",chapter:"1",symbol:"♨",missable:false,description:"Сосуд, помогающий противостоять огню. Получается за исследование секретной области первой главы и победу над Старым Цзинь-чи.",source:"Глава 1 · Древний храм Гуаньинь"},
{id:"red-tides",name:"Red Tides",ru:"Красные приливы",category:"Трансформации",chapter:"1",symbol:"♨",missable:false,description:"Трансформация в Гуанчжи. Получается после победы над этим духом-хранителем.",source:"Глава 1 · Лес волков"},
{id:"skandha-form",name:"Skandha of Form",ru:"Скандха формы",category:"Ключевые предметы",chapter:"1",symbol:"◈",missable:false,description:"Один из предметов серии Скандх. Находится во время исследования первой главы.",source:"Глава 1"},
{id:"loong-scales",name:"Loong Scales",ru:"Чешуя дракона",category:"Ключевые предметы",chapter:"2",symbol:"◈",missable:false,description:"Ключевой предмет, открывающий доступ к скрытым битвам с драконами в нескольких регионах.",source:"Глава 2 · Деревня Ветряных холмов"},
{id:"keenness-tiger",name:"Tiger Tally",ru:"Тигриная подвеска",category:"Диковинки",chapter:"2",symbol:"✧",missable:false,description:"Диковинка, связанная с секретной линией испытаний во второй главе.",source:"Глава 2"},
{id:"venomous-armguard",name:"Venomous Armguard",ru:"Ядовитые наручи",category:"Броня",chapter:"4",symbol:"⬡",missable:true,description:"Наручи, которые можно получить, разрушив четыре конечности Второго принца скорпиона во время боя. Важно не убить босса слишком рано.",source:"Глава 4 · Паучье логово · Можно пропустить"},
{id:"plantain-fan",name:"Plantain Fan",ru:"Банановый веер",category:"Сосуды",chapter:"5",symbol:"❀",missable:false,description:"Мощный сосуд, который становится доступен по ходу основной сюжетной линии.",source:"Глава 5"},
{id:"flame-orb",name:"Flame Orb",ru:"Огненная сфера",category:"Диковинки",chapter:"5",symbol:"✧",missable:false,description:"Диковинка, связанная с огненными испытаниями пятой главы.",source:"Глава 5"},
{id:"golden-feng-tail",name:"Golden Feng-Tail Crown",ru:"Золотая корона Фэн-вэя",category:"Броня",chapter:"6",symbol:"♛",missable:false,description:"Головной убор, который можно получить в шестой главе после выполнения соответствующего испытания.",source:"Глава 6"},
{id:"ruyi-jingu-bang",name:"Ruyi Jingu Bang",ru:"Посох Жуи Цзиньгу Бан",category:"Оружие",chapter:"6",symbol:"⚔",missable:false,description:"Легендарный посох Сунь Укуна, связанный с финальной частью основного приключения.",source:"Глава 6"}
];
const CATEGORIES=["Все","Оружие","Броня","Диковинки","Сосуды","Духи","Трансформации","Реликвии","Заклинания","Тыквы","Напитки","Выдержки","Лекарства","Формулы","Материалы","Ингредиенты","Ключевые предметы"];
const STORAGE_KEY="destined-one-tracker-v1";
let collected=loadProgress(),activeCategory="Все",activeItem=null;
const $=id=>document.getElementById(id);
function loadProgress(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch{return []}}
function saveProgress(){localStorage.setItem(STORAGE_KEY,JSON.stringify(collected))}
function renderCategories(){
  $("categoryList").innerHTML=CATEGORIES.map(cat=>{const count=cat==="Все"?ITEMS.length:ITEMS.filter(i=>i.category===cat).length;return '<button class="category-tab '+(activeCategory===cat?"active":"")+'" data-category="'+cat+'">'+cat+' <span>'+count+'</span></button>'}).join("");
  document.querySelectorAll(".category-tab").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;renderCategories();renderItems()}));
}
function getFiltered(){
 const q=$("searchInput").value.trim().toLowerCase(),status=$("statusFilter").value,chapter=$("chapterFilter").value;
 return ITEMS.filter(i=>{
  const text=(i.name+" "+i.ru+" "+i.category+" "+i.description).toLowerCase();
  return (activeCategory==="Все"||i.category===activeCategory)&&(!q||text.includes(q))&&(status==="all"||(status==="collected"&&collected.includes(i.id))||(status==="missing"&&!collected.includes(i.id))||(status==="missable"&&i.missable))&&(chapter==="all"||(chapter==="special"?i.chapter==="special":i.chapter===chapter));
 });
}
function renderItems(){
 const list=getFiltered();$("itemGrid").innerHTML=list.map(i=>{const done=collected.includes(i.id);return '<article class="item-card '+(done?"is-collected":"")+'" data-id="'+i.id+'"><div class="card-top"><div class="item-icon">'+i.symbol+'</div><span class="checkmark">✓</span></div><div class="item-category">'+i.category+'</div><h3 class="item-name">'+i.ru+'</h3><div class="item-bottom"><span>'+i.name+'</span><span class="'+(i.missable?"missable":"")+'">'+(i.missable?"МОЖНО ПРОПУСТИТЬ":"ГЛАВА "+i.chapter)+'</span></div></article>'}).join("");
 $("emptyState").hidden=list.length!==0;$("resultLabel").textContent="Показано "+list.length+" предметов";
 document.querySelectorAll(".item-card").forEach(card=>card.addEventListener("click",()=>openDetails(card.dataset.id)));
 updateProgress();
}
function updateProgress(){const total=ITEMS.length,done=ITEMS.filter(i=>collected.includes(i.id)).length,pct=total?Math.round(done/total*100):0;$("progressPercent").textContent=pct+"%";$("progressCount").textContent=done+" из "+total+" собрано";$("progressFill").style.width=pct+"%";$("totalCount").textContent=total;$("collectedCount").textContent=done;$("missingCount").textContent=total-done}
function openDetails(id){activeItem=ITEMS.find(i=>i.id===id);if(!activeItem)return;$("detailSymbol").textContent=activeItem.symbol;$("detailCategory").textContent=activeItem.category+" · ГЛАВА "+activeItem.chapter;$("detailName").textContent=activeItem.ru+" / "+activeItem.name;$("detailDescription").textContent=activeItem.description;$("detailMeta").textContent=activeItem.source+(activeItem.missable?" · ВНИМАНИЕ: МОЖНО ПРОПУСТИТЬ":"");$("detailToggle").textContent=collected.includes(id)?"Убрать отметку":"Отметить собранным";$("detailDialog").showModal()}
function toggleItem(id){collected=collected.includes(id)?collected.filter(x=>x!==id):[...collected,id];saveProgress();renderItems();if(activeItem&&activeItem.id===id)$("detailToggle").textContent=collected.includes(id)?"Убрать отметку":"Отметить собранным"}
$("searchInput").addEventListener("input",renderItems);$("statusFilter").addEventListener("change",renderItems);$("chapterFilter").addEventListener("change",renderItems);
$("closeDialog").addEventListener("click",()=>$("detailDialog").close());$("detailToggle").addEventListener("click",()=>activeItem&&toggleItem(activeItem.id));
$("detailDialog").addEventListener("click",e=>{if(e.target===$("detailDialog"))$("detailDialog").close()});
$("resetFilters").addEventListener("click",()=>{$("searchInput").value="";$("statusFilter").value="all";$("chapterFilter").value="all";activeCategory="Все";renderCategories();renderItems()});
$("exportBtn").addEventListener("click",()=>{const data={format:"destined-one-tracker",version:1,exportedAt:new Date().toISOString(),collected};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="wukong-progress.json";a.click();URL.revokeObjectURL(url)});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());const ids=Array.isArray(data)?data:data.collected;if(!Array.isArray(ids))throw new Error();collected=[...new Set(ids.filter(id=>ITEMS.some(i=>i.id===id)))];saveProgress();renderItems();alert("Прогресс импортирован.")}catch{alert("Не удалось прочитать файл прогресса.")}e.target.value=""});
renderCategories();renderItems();