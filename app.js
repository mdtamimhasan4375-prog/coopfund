"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const fmt=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const today=()=>new Date().toISOString().slice(0,10);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
/* theme */
const savedTheme=localStorage.getItem("coopfund_theme");if(savedTheme)document.documentElement.dataset.theme=savedTheme;
document.addEventListener("click",e=>{
  if(e.target.closest("#themeBtn")){const cur=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=cur;localStorage.setItem("coopfund_theme",cur);toast(cur==="dark"?"Dark theme on":"Light theme on")}
  if(e.target.closest("#menuBtn"))$("#mainNav").classList.toggle("open");
  const fq=e.target.closest(".faq-q");if(fq)fq.parentElement.classList.toggle("open");
  if(e.target.closest("[data-close]"))e.target.closest(".modal-bg").classList.remove("open");
  if(e.target.classList.contains("modal-bg"))e.target.classList.remove("open");
});
function openModal(id){$("#"+id).classList.add("open")}
/* ---------- data ---------- */
const SAVINGS=[
{id:"s1",name:"Weekly Samiti Savings",cat:"Regular",rate:7.5,min:100,term:"Open-ended",img:"images/piggy.jpg",desc:"Save from ৳100 every week at your group meeting. Withdraw any time after 3 months, with profit added every June and December.",features:["Weekly deposit at group meeting","Profit credited twice a year","Passbook + mobile statement"]},
{id:"s2",name:"Monthly Deposit Scheme (DPS)",cat:"Regular",rate:9.0,min:500,term:"1–10 years",img:"images/family.jpg",desc:"A fixed monthly deposit that grows into a lump sum for a daughter's wedding, a tin roof, or a child's admission fees.",features:["৳500–৳20,000 per month","Auto-debit from savings","Loan up to 80% of balance"]},
{id:"s3",name:"Harvest Season Savings",cat:"Seasonal",rate:8.25,min:1000,term:"6 months",img:"images/wheat.jpg",desc:"Deposit after the Aman or Boro harvest and let it grow through the lean months, ready when seeds and fertiliser are needed.",features:["Built around crop seasons","Bonus profit at maturity","Free crop advisory visit"]},
{id:"s4",name:"Women's Enterprise Savings",cat:"Special",rate:9.5,min:200,term:"Open-ended",img:"images/weaving.jpg",desc:"For women running tailoring, poultry, handicraft or grocery businesses — save weekly and unlock a larger enterprise loan.",features:["Higher profit rate for women members","Business training included","Enterprise loan priority"]},
{id:"s5",name:"Education Savings Plan",cat:"Goal",rate:9.25,min:300,term:"2–12 years",img:"images/portrait-young.jpg",desc:"Save monthly toward SSC, HSC and university costs. CoopFund adds a ৳5,000 scholarship bonus when your child passes with GPA 5.00.",features:["Scholarship bonus on GPA 5.00","Flexible monthly amount","Nominee protection included"]},
{id:"s6",name:"Hajj & Umrah Savings",cat:"Goal",rate:8.75,min:1000,term:"1–5 years",img:"images/farmland.jpg",desc:"A Shariah-conscious savings plan with profit shared from cooperative earnings, planned around your intended travel year.",features:["Profit from cooperative earnings","Travel-year planning help","Group travel discount partner"]},
{id:"s7",name:"Fixed Deposit (FDR)",cat:"Fixed",rate:10.5,min:10000,term:"3 months–3 years",img:"images/handshake.jpg",desc:"Lock a lump sum for a fixed term and earn our highest profit rate, paid monthly or at maturity — your choice.",features:["Up to 10.50% yearly profit","Monthly profit payout option","Renewal reminder by SMS"]},
{id:"s8",name:"Share Capital Account",cat:"Membership",rate:12.0,min:1000,term:"While a member",img:"images/meeting.jpg",desc:"Every member owns shares in CoopFund. Shareholders vote at the annual general meeting and received 12% dividend last year.",features:["One member, one vote","Annual dividend","Share certificate issued"]}
];
const LOANS=[
{id:"l1",name:"General Microloan",cat:"General",rate:24,max:100000,term:"46 weekly instalments",img:"images/veg-market.jpg",desc:"Our core group-based loan for small trade, grocery stock, rickshaw-van repair and household enterprise.",elig:"6 months membership + regular weekly savings"},
{id:"l2",name:"Agriculture Loan",cat:"Agriculture",rate:18,max:200000,term:"Seasonal, up to 12 months",img:"images/tractor.jpg",desc:"Seeds, fertiliser, irrigation and harvest labour — repaid after the crop is sold, with a grace period while it grows.",elig:"Farming household with cultivable land or lease"},
{id:"l3",name:"Livestock Loan",cat:"Agriculture",rate:19,max:150000,term:"12–18 months",img:"images/cow.jpg",desc:"Buy a milch cow, goats or poultry flock. Includes a free veterinary check and livestock insurance cover.",elig:"Space for animals + group recommendation"},
{id:"l4",name:"Women Enterprise Loan",cat:"Enterprise",rate:21,max:300000,term:"12–24 months",img:"images/basket-makers.jpg",desc:"For women-led tailoring, handicraft, food processing and retail businesses ready to grow beyond the courtyard.",elig:"Women members with a running business"},
{id:"l5",name:"Small Business Loan",cat:"Enterprise",rate:22,max:500000,term:"12–36 months",img:"images/market-carrots.jpg",desc:"Working capital and equipment for shops, workshops and traders — assessed on your cash flow, not land papers.",elig:"1 year trading history, trade licence if available"},
{id:"l6",name:"Housing Improvement Loan",cat:"Housing",rate:20,max:400000,term:"24–60 months",img:"images/family.jpg",desc:"Tin roof to concrete, a sanitary latrine, a tube-well or an extra room — build in stages your income can carry.",elig:"Own homestead land, 1 year membership"},
{id:"l7",name:"Education Loan",cat:"Education",rate:15,max:200000,term:"12–48 months",img:"images/portrait-young.jpg",desc:"Admission fees, books and coaching for college and university students, with repayment starting after graduation.",elig:"Student admission proof + guardian member"},
{id:"l8",name:"Emergency Loan",cat:"General",rate:12,max:30000,term:"Up to 6 months",img:"images/handshake.jpg",desc:"Illness, a broken tube-well, a sudden repair — approved within 48 hours for members in good standing.",elig:"Good repayment record, group approval"},
{id:"l9",name:"Seasonal Monga Loan",cat:"Agriculture",rate:10,max:50000,term:"Lean season, 6 months",img:"images/soil.jpg",desc:"Low-cost support through the monga lean season in the north, so families never sell assets to eat.",elig:"Northern region branches, seasonal workers"},
{id:"l10",name:"Solar & Green Loan",cat:"Housing",rate:16,max:120000,term:"12–36 months",img:"images/hero-rice.jpg",desc:"Solar home systems, improved cookstoves and biogas — lower kerosene bills from the first month.",elig:"Homeowner member, site visit"},
{id:"l11",name:"Fisheries Loan",cat:"Agriculture",rate:19,max:250000,term:"10–14 months",img:"images/milk.jpg",desc:"Pond lease, fingerlings and feed for fish farmers, repaid in instalments matched to partial harvests.",elig:"Pond ownership or lease agreement"},
{id:"l12",name:"Graduate Enterprise Loan",cat:"Enterprise",rate:20,max:1000000,term:"24–48 months",img:"images/woodworker.jpg",desc:"For members who have repaid three microloans and outgrown them — larger capital, monthly instalments, mentor support.",elig:"3 completed loan cycles with CoopFund"}
];
const DISTRICTS=["Narail","Khulna","Jashore","Barishal","Rangpur","Bogura","Cumilla","Sylhet"];
const GROUPS=[
["Shapla Mohila Samiti","Narail","Narail Sadar","Saturday","9:00 AM",24,"Rokeya Begum"],["Surjomukhi Samiti","Narail","Lohagara","Sunday","10:00 AM",22,"Fatema Khatun"],
["Padma Savings Group","Khulna","Dumuria","Monday","9:30 AM",26,"Nasrin Sultana"],["Meghna Mohila Samiti","Khulna","Paikgachha","Tuesday","8:30 AM",20,"Shirin Akter"],
["Jamuna Krishi Samiti","Jashore","Jashore Sadar","Wednesday","9:00 AM",28,"Abdul Karim"],["Kapotakkho Samiti","Jashore","Keshabpur","Thursday","10:00 AM",21,"Momena Begum"],
["Kirtankhola Group","Barishal","Barishal Sadar","Saturday","9:00 AM",25,"Jharna Rani"],["Tentulia Mohila Samiti","Barishal","Bakerganj","Sunday","9:30 AM",23,"Salma Begum"],
["Teesta Savings Samiti","Rangpur","Rangpur Sadar","Monday","8:00 AM",27,"Amina Khatun"],["Dharla Krishi Group","Rangpur","Kurigram Road","Tuesday","9:00 AM",24,"Rahima Begum"],
["Karatoa Samiti","Bogura","Bogura Sadar","Wednesday","10:00 AM",26,"Hasina Begum"],["Jamuna Char Group","Bogura","Sariakandi","Thursday","8:30 AM",19,"Morjina Khatun"],
["Gomati Mohila Samiti","Cumilla","Cumilla Sadar","Saturday","9:30 AM",25,"Farhana Akter"],["Titas Savings Group","Cumilla","Daudkandi","Sunday","10:00 AM",22,"Rina Begum"],
["Surma Samiti","Sylhet","Sylhet Sadar","Monday","9:00 AM",24,"Shahina Begum"],["Kushiyara Group","Sylhet","Beanibazar","Tuesday","10:30 AM",20,"Nasima Khatun"],
["Nabaganga Samiti","Narail","Kalia","Wednesday","9:00 AM",23,"Anwara Begum"],["Bhairab Mohila Group","Khulna","Khulna Sadar","Thursday","9:30 AM",26,"Kulsum Begum"]
].map((g,i)=>({id:"g"+(i+1),name:g[0],district:g[1],area:g[2],day:g[3],time:g[4],members:g[5],leader:g[6],seats:30-g[5]}));
const BRANCHES=[
["Narail Sadar Branch","Narail","CoopFund Bhaban, Rupganj Bazar Road, Narail Sadar","01711-240501",18400,2011],
["Lohagara Branch","Narail","Lohagara Bazar, beside Upazila Parishad","01711-240502",9200,2014],
["Khulna Sadar Branch","Khulna","KDA Avenue, Khulna","01711-240503",22100,2012],
["Dumuria Branch","Khulna","Dumuria Bazar Road, Khulna","01711-240504",11800,2016],
["Jashore Sadar Branch","Jashore","M.K. Road, Jashore","01711-240505",19600,2013],
["Barishal Sadar Branch","Barishal","Sadar Road, Barishal","01711-240506",17300,2015],
["Rangpur Sadar Branch","Rangpur","Station Road, Rangpur","01711-240507",24800,2010],
["Bogura Sadar Branch","Bogura","Satmatha, Bogura","01711-240508",15900,2017],
["Cumilla Sadar Branch","Cumilla","Kandirpar, Cumilla","01711-240509",14200,2018],
["Sylhet Sadar Branch","Sylhet","Zindabazar, Sylhet","01711-240510",13600,2019],
["Kalia Branch","Narail","Kalia Bazar, Narail","01711-240511",7400,2020],
["Paikgachha Branch","Khulna","Paikgachha Bazar, Khulna","01711-240512",6800,2021]
].map((b,i)=>({id:"b"+(i+1),name:b[0],district:b[1],address:b[2],phone:b[3],members:b[4],since:b[5]}));
const STORIES=[
{name:"Rokeya Begum",place:"Narail Sadar",img:"images/portrait-woman.jpg",title:"From two goats to a dairy route",text:"Rokeya joined Shapla Samiti in 2019 saving ৳100 a week. Her first ৳40,000 livestock loan bought two goats; her third bought a milch cow. Today she sells 14 litres of milk a day to neighbours and employs her daughter-in-law.",loan:"Livestock Loan · ৳1,50,000"},
{name:"Abdul Karim",place:"Jashore",img:"images/portrait-man.jpg",title:"A power tiller shared by twelve farmers",text:"Karim's agriculture group pooled their savings and took a joint loan for a power tiller. Members hire it at half the market rate, and the hire income repays the loan two months early every season.",loan:"Agriculture Loan · ৳2,00,000"},
{name:"Farhana Akter",place:"Cumilla",img:"images/portrait-young.jpg",title:"Tailoring orders from three districts",text:"Farhana started with one sewing machine and a ৳60,000 women enterprise loan. After CoopFund's bookkeeping training she took a second loan for three machines and now stitches school uniforms for 11 schools.",loan:"Women Enterprise Loan · ৳3,00,000"},
{name:"Nasrin Sultana",place:"Khulna",img:"images/advisor.jpg",title:"A grocery shop that survived the flood",text:"When floodwater took her stock in 2023, Nasrin's emergency loan arrived in two days and her group rescheduled her instalments. The shop reopened in a week — and her savings never stopped.",loan:"Emergency Loan · ৳30,000"},
{name:"Hasina Begum",place:"Bogura",img:"images/basket-makers.jpg",title:"Basket weaving, exported",text:"Hasina's weaving group of 18 women now supplies baskets to a Dhaka exporter. Their graduate enterprise loan paid for a storage shed and better cane, doubling each member's monthly income.",loan:"Graduate Enterprise Loan · ৳6,00,000"},
{name:"Morjina Khatun",place:"Sariakandi, Bogura",img:"images/family.jpg",title:"Through monga without selling the cow",text:"Every lean season Morjina's family used to sell something. The seasonal monga loan changed that: food and school costs covered, repaid after the potato harvest, cow still in the shed.",loan:"Seasonal Monga Loan · ৳50,000"}
];
const TRAINING=[
{id:"t1",name:"Bookkeeping for Small Business",when:"First Saturday monthly",place:"Narail Sadar Branch",seats:30,fee:"Free for members"},
{id:"t2",name:"Livestock Care & Vaccination",when:"Second Tuesday monthly",place:"Rangpur Sadar Branch",seats:40,fee:"Free for members"},
{id:"t3",name:"Tailoring Business Growth",when:"Third Sunday monthly",place:"Cumilla Sadar Branch",seats:25,fee:"৳200"},
{id:"t4",name:"Safe Pesticide & Soil Health",when:"Seasonal, before Boro",place:"Jashore Sadar Branch",seats:50,fee:"Free for members"},
{id:"t5",name:"Digital Payments & Mobile Banking",when:"Last Thursday monthly",place:"Khulna Sadar Branch",seats:35,fee:"Free for members"},
{id:"t6",name:"Group Leader Training",when:"Quarterly, 2 days",place:"Head Office, Narail",seats:60,fee:"Free for group leaders"}
];
/* ---------- accounts ---------- */
const USERS_KEY="coopfund_users",SESSION_KEY="coopfund_session";
const getUsers=()=>JSON.parse(localStorage.getItem(USERS_KEY)||"[]");
const saveUsers=u=>localStorage.setItem(USERS_KEY,JSON.stringify(u));
const session=()=>localStorage.getItem(SESSION_KEY);
const currentUser=()=>getUsers().find(u=>u.email===session())||null;
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  if(crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  let h=0;const s=salt+pw;for(let i=0;i<s.length;i++){h=(h<<5)-h+s.charCodeAt(i);h|=0}return "h"+Math.abs(h);
}
function updateUser(fn){const users=getUsers();const i=users.findIndex(u=>u.email===session());if(i<0)return null;fn(users[i]);saveUsers(users);return users[i]}
function requireLogin(next){if(!currentUser()){toast("Please log in to your member account first");setTimeout(()=>location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop()),900);return false}return true}
function seedMember(u){
  u.memberNo="CF-"+String(100000+Math.floor(Math.random()*899999));
  u.shares=5000;u.savingsBal=12450;u.dividend=600;
  u.loan={name:"General Microloan",principal:60000,outstanding:38500,weekly:1420,paidWeeks:17,totalWeeks:46,nextDue:"Saturday"};
  u.transactions=[
    {date:"2026-12-20",type:"Weekly savings deposit",amount:500,balance:12450},
    {date:"2026-12-20",type:"Loan instalment paid (week 17)",amount:-1420,balance:11950},
    {date:"2026-12-13",type:"Weekly savings deposit",amount:500,balance:13370},
    {date:"2026-12-13",type:"Loan instalment paid (week 16)",amount:-1420,balance:12870},
    {date:"2026-12-06",type:"Weekly savings deposit",amount:500,balance:14290},
    {date:"2026-11-29",type:"Share purchase (5 shares)",amount:-5000,balance:13790},
    {date:"2026-11-22",type:"Loan disbursed — General Microloan",amount:60000,balance:18790}
  ];
  u.applications=[];u.savingsAccounts=[{name:"Weekly Samiti Savings",amount:500,freq:"Weekly",opened:"2026-11-22"}];
  u.groupRequests=[];u.bookings=[];
  u.notifications=[
    {text:"Your group meeting is this Saturday at 9:00 AM. Weekly savings ৳500 and instalment ৳1,420 are due.",read:false,date:"2026-12-26"},
    {text:"Dividend of ৳600 on your share capital was credited for FY 2025–26.",read:false,date:"2026-12-15"},
    {text:"Bookkeeping training seats are open at Narail Sadar Branch.",read:true,date:"2026-12-05"}
  ];
  return u;
}
/* header account state */
document.addEventListener("DOMContentLoaded",()=>{
  const slot=$("#accountSlot");const u=currentUser();
  if(slot){slot.innerHTML=u?`<a class="btn small" href="dashboard.html">${u.name.split(" ")[0]} · Dashboard</a>`:`<a class="btn small alt" href="login.html">Log in</a> <a class="btn small" href="signup.html">Become a member</a>`}
  const page=location.pathname.split("/").pop()||"index.html";
  $$("#mainNav a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active")});
  const y=$("#year");if(y)y.textContent=new Date().getFullYear();
  initPage(page);
});
function cardSavings(s){return `<article class="card"><img src="${s.img}" alt="${s.name}"><div class="card-body"><span class="tag">${s.cat}</span><h3>${s.name}</h3><div class="rate">${s.rate.toFixed(2)}% <small style="font-size:.95rem;color:var(--muted)">profit / year</small></div><p>${s.desc}</p><p class="meta">From ${fmt(s.min)} · ${s.term}</p><div class="card-foot"><button class="btn small" onclick="openSavings('${s.id}')">Open account</button><button class="btn small alt" onclick="detailSavings('${s.id}')">Details</button></div></div></article>`}
function cardLoan(l){return `<article class="card"><img src="${l.img}" alt="${l.name}"><div class="card-body"><span class="tag">${l.cat}</span><h3>${l.name}</h3><div class="rate">Up to ${fmt(l.max)}</div><p>${l.desc}</p><p class="meta">${l.rate}% declining · ${l.term}</p><div class="card-foot"><button class="btn small terra" onclick="applyLoan('${l.id}')">Apply now</button><button class="btn small alt" onclick="detailLoan('${l.id}')">Details</button></div></div></article>`}
window.detailSavings=id=>{const s=SAVINGS.find(x=>x.id===id);$("#detailBody").innerHTML=`<img src="${s.img}" alt="" style="border-radius:14px;height:200px;width:100%;object-fit:cover"><h3>${s.name}</h3><div class="rate">${s.rate.toFixed(2)}% profit / year</div><p>${s.desc}</p><ul class="checks">${s.features.map(f=>`<li>${f}</li>`).join("")}</ul><p class="meta">Minimum ${fmt(s.min)} · Term: ${s.term}. Profit is calculated on the daily balance and credited in June and December.</p><button class="btn" onclick="openSavings('${s.id}')">Open this account</button>`;openModal("detailModal")};
window.detailLoan=id=>{const l=LOANS.find(x=>x.id===id);const wk=Math.round(l.max*(1+l.rate/200)/46);$("#detailBody").innerHTML=`<img src="${l.img}" alt="" style="border-radius:14px;height:200px;width:100%;object-fit:cover"><h3>${l.name}</h3><div class="rate">Up to ${fmt(l.max)}</div><p>${l.desc}</p><table class="data"><tr><td>Service charge</td><td><b>${l.rate}%</b> on declining balance</td></tr><tr><td>Repayment</td><td>${l.term}</td></tr><tr><td>Example</td><td>${fmt(l.max)} over 46 weeks ≈ ${fmt(wk)}/week</td></tr><tr><td>Who can apply</td><td>${l.elig}</td></tr><tr><td>Processing fee</td><td>1% of loan, max ৳1,000</td></tr></table><p class="meta">No land papers for loans up to ৳1,00,000. Group guarantee applies.</p><button class="btn terra" onclick="applyLoan('${l.id}')">Apply for this loan</button>`;openModal("detailModal")};
window.openSavings=id=>{if(!requireLogin("savings.html"))return;const s=SAVINGS.find(x=>x.id===id);$("#savingsFormTitle").textContent="Open: "+s.name;$("#savingsId").value=id;$("#savingsAmount").min=s.min;$("#savingsAmount").value=s.min;$("#savingsHint").textContent="Minimum "+fmt(s.min)+" · "+s.rate.toFixed(2)+"% profit/year";$$(".modal-bg").forEach(m=>m.classList.remove("open"));openModal("savingsModal")};
window.applyLoan=id=>{if(!requireLogin("loans.html"))return;const l=LOANS.find(x=>x.id===id);$("#loanFormTitle").textContent="Apply: "+l.name;$("#loanId").value=id;$("#loanAmount").max=l.max;$("#loanAmount").value=Math.min(50000,l.max);$("#loanHint").textContent="Up to "+fmt(l.max)+" · "+l.rate+"% declining · "+l.term;updateLoanPreview();$$(".modal-bg").forEach(m=>m.classList.remove("open"));openModal("loanModal")};
window.updateLoanPreview=()=>{const l=LOANS.find(x=>x.id===$("#loanId").value);if(!l)return;const amt=+$("#loanAmount").value||0,weeks=+$("#loanWeeks").value||46;const total=amt*(1+(l.rate/100)*(weeks/52)/2);$("#loanPreview").innerHTML=amt?`Weekly instalment ≈ <b>${fmt(total/weeks)}</b> for ${weeks} weeks · total repayable ≈ <b>${fmt(total)}</b>`:""};
window.joinGroup=id=>{if(!requireLogin("groups.html"))return;const g=GROUPS.find(x=>x.id===id);const u=updateUser(u=>{if(!u.groupRequests.some(r=>r.id===id))u.groupRequests.push({id,name:g.name,district:g.district,status:"Pending branch review",date:today()})});toast("Join request sent to "+g.name+" — the branch will confirm at the next meeting");};
window.bookTraining=id=>{if(!requireLogin("stories.html"))return;const t=TRAINING.find(x=>x.id===id);updateUser(u=>{if(!u.bookings.some(b=>b.id===id))u.bookings.push({id,name:t.name,when:t.when,place:t.place,date:today()})});toast("Seat booked: "+t.name+" ("+t.when+")")};
function renderList(el,items,cardFn){el.innerHTML=items.length?items.map(cardFn).join(""):`<div class="empty" style="grid-column:1/-1"><h3>Nothing matches</h3><p>Try a different search or filter.</p></div>`}

function bindModalForms(){
  const sf=$("#savingsForm");
  if(sf&&!sf.dataset.bound){sf.dataset.bound=1;sf.addEventListener("submit",e=>{e.preventDefault();const s=SAVINGS.find(x=>x.id===$("#savingsId").value);const amt=+$("#savingsAmount").value;
    if(amt<s.min){$("#savingsErr").textContent="Minimum opening amount is "+fmt(s.min);return}
    updateUser(u=>{u.savingsAccounts.push({name:s.name,amount:amt,freq:$("#savingsFreq").value,opened:today()});u.notifications.unshift({text:s.name+" opened with "+fmt(amt)+" ("+$("#savingsFreq").value+").",read:false,date:today()})});
    $("#savingsModal").classList.remove("open");toast(s.name+" opened — see it in your dashboard")});}
  const lf=$("#loanForm");
  if(lf&&!lf.dataset.bound){lf.dataset.bound=1;["loanAmount","loanWeeks"].forEach(id=>$("#"+id).addEventListener("input",updateLoanPreview));
    lf.addEventListener("submit",e=>{e.preventDefault();const l=LOANS.find(x=>x.id===$("#loanId").value);const amt=+$("#loanAmount").value;
    if(amt<5000||amt>l.max){$("#loanErr").textContent="Amount must be between ৳5,000 and "+fmt(l.max);return}
    if(!$("#loanPurpose").value.trim()){$("#loanErr").textContent="Tell us briefly what the loan is for";return}
    const ref="CF-LN-"+Math.floor(100000+Math.random()*899999);
    updateUser(u=>{u.applications.unshift({ref,name:l.name,amount:amt,weeks:+$("#loanWeeks").value,purpose:$("#loanPurpose").value.trim(),status:"Under group review",date:today()});
      u.notifications.unshift({text:"Loan application "+ref+" ("+l.name+", "+fmt(amt)+") received. Your group leader reviews it this week.",read:false,date:today()})});
    $("#loanModal").classList.remove("open");toast("Application "+ref+" submitted — track it in your dashboard")});}
}

function initPage(page){bindModalForms();
  if(page==="index.html"||page===""){initCalc();renderList($("#homeSavings"),SAVINGS.slice(0,3),cardSavings);renderList($("#homeLoans"),LOANS.slice(0,3),cardLoan);
    $("#homeGroups").innerHTML=GROUPS.slice(0,4).map(groupCard).join("");
    $("#homeStories").innerHTML=STORIES.slice(0,3).map(storyCard).join("");}
  if(page==="savings.html"){const draw=()=>{let items=SAVINGS.filter(s=>(!$("#q").value||(s.name+s.desc).toLowerCase().includes($("#q").value.toLowerCase()))&&($("#cat").value==="All"||s.cat===$("#cat").value));
    if($("#sort").value==="rate")items.sort((a,b)=>b.rate-a.rate);if($("#sort").value==="min")items.sort((a,b)=>a.min-b.min);renderList($("#list"),items,cardSavings);$("#count").textContent=items.length+" savings products"};
    ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();}
  if(page==="loans.html"){const draw=()=>{let items=LOANS.filter(l=>(!$("#q").value||(l.name+l.desc).toLowerCase().includes($("#q").value.toLowerCase()))&&($("#cat").value==="All"||l.cat===$("#cat").value));
    if($("#sort").value==="max")items.sort((a,b)=>b.max-a.max);if($("#sort").value==="rate")items.sort((a,b)=>a.rate-b.rate);renderList($("#list"),items,cardLoan);$("#count").textContent=items.length+" loan products"};
    ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();initCalc();
    $("#eligForm").addEventListener("submit",e=>{e.preventDefault();let score=0;const m=+$("#eligMonths").value,s=+$("#eligSave").value;
      if(m>=6)score+=35;else if(m>=3)score+=18;if(s>=500)score+=35;else if(s>=200)score+=20;else if(s>0)score+=8;
      if($("#eligGroup").value==="yes")score+=20;if($("#eligRecord").value==="clean")score+=10;
      const maxLoan=score>=80?300000:score>=60?150000:score>=40?75000:score>=20?30000:0;
      $("#eligResult").innerHTML=maxLoan?`<div class="notice"><b>You look eligible for up to ${fmt(maxLoan)}.</b> Final approval depends on your group's recommendation and branch verification. <a href="#list" style="text-decoration:underline">Browse loans below</a>.</div>`
        :`<div class="notice"><b>Not quite yet.</b> Save weekly for at least 3–6 months and join a samiti group — most members qualify for their first loan within six months.</div>`});}
  if(page==="groups.html"){const draw=()=>{let items=GROUPS.filter(g=>(!$("#q").value||(g.name+g.area+g.leader).toLowerCase().includes($("#q").value.toLowerCase()))&&($("#district").value==="All"||g.district===$("#district").value)&&($("#day").value==="All"||g.day===$("#day").value));
    if($("#sort").value==="seats")items.sort((a,b)=>b.seats-a.seats);if($("#sort").value==="members")items.sort((a,b)=>b.members-a.members);
    $("#list").innerHTML=items.length?items.map(groupCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No groups match</h3><p>Try another district or meeting day.</p></div>`;$("#count").textContent=items.length+" samiti groups"};
    ["q","district","day","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();}
  if(page==="branches.html"){const draw=()=>{let items=BRANCHES.filter(b=>(!$("#q").value||(b.name+b.address).toLowerCase().includes($("#q").value.toLowerCase()))&&($("#district").value==="All"||b.district===$("#district").value));
    $("#list").innerHTML=items.length?items.map(b=>`<article class="card"><div class="card-body"><span class="tag">${b.district} district</span><h3>${b.name}</h3><p>${b.address}</p><p class="meta">☎ <a href="tel:+880${b.phone.slice(1)}">${b.phone}</a> · Sun–Thu 9 AM–5 PM</p><p class="meta">${b.members.toLocaleString()} members · serving since ${b.since}</p><div class="card-foot"><a class="btn small alt" href="groups.html">Groups near here</a><a class="btn small" href="contact.html">Contact branch</a></div></div></article>`).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No branches match</h3></div>`;$("#count").textContent=items.length+" branches"};
    ["q","district"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();}
  if(page==="stories.html"){$("#stories").innerHTML=STORIES.map(storyCard).join("");
    $("#training").innerHTML=TRAINING.map(t=>`<article class="card"><div class="card-body"><span class="tag">${t.fee}</span><h3>${t.name}</h3><p class="meta">🗓 ${t.when}<br>📍 ${t.place}<br>Seats: ${t.seats}</p><div class="card-foot"><button class="btn small" onclick="bookTraining('${t.id}')">Book a seat</button></div></div></article>`).join("");}
  if(page==="signup.html"){$("#signupForm").addEventListener("submit",async e=>{e.preventDefault();
    const name=$("#name").value.trim(),email=$("#email").value.trim().toLowerCase(),phone=$("#phone").value.trim(),pw=$("#password").value,district=$("#district").value;
    const err=m=>$("#err").textContent=m;
    if(name.length<3)return err("Please enter your full name");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return err("Enter a valid email address");
    if(!/^01[3-9]\d{8}$/.test(phone))return err("Enter an 11-digit mobile number starting 01");
    if(pw.length<8)return err("Password must be at least 8 characters");
    if($("#password2").value!==pw)return err("Passwords do not match");
    if(!$("#agree").checked)return err("Please agree to the cooperative membership terms");
    const users=getUsers();if(users.some(u=>u.email===email))return err("An account with this email already exists — log in instead");
    const salt=Math.random().toString(36).slice(2,10);
    const user=seedMember({name,email,phone,district,salt,pwHash:await hashPw(pw,salt),joined:today()});
    users.push(user);saveUsers(users);localStorage.setItem(SESSION_KEY,email);
    toast("Welcome to CoopFund, "+name.split(" ")[0]+" — member no. "+user.memberNo);
    setTimeout(()=>location.href="dashboard.html",900)});}
  if(page==="login.html"){$("#loginForm").addEventListener("submit",async e=>{e.preventDefault();
    const email=$("#email").value.trim().toLowerCase(),pw=$("#password").value;
    const u=getUsers().find(x=>x.email===email);
    if(!u||await hashPw(pw,u.salt)!==u.pwHash){$("#err").textContent="Email or password does not match our records";return}
    localStorage.setItem(SESSION_KEY,email);toast("Welcome back, "+u.name.split(" ")[0]);
    const next=new URLSearchParams(location.search).get("next");
    setTimeout(()=>location.href=next&&/^[a-z]+\.html$/.test(next)?next:"dashboard.html",700)});}
  if(page==="forgot.html"){$("#forgotForm").addEventListener("submit",e=>{e.preventDefault();
    const email=$("#email").value.trim().toLowerCase();const u=getUsers().find(x=>x.email===email);
    $("#result").innerHTML=u?`<div class="notice">A password reset link has been sent to <b>${email}</b>. It stays valid for 30 minutes. If it does not arrive, visit your branch with your member passbook.</div>`
      :`<div class="notice">If an account exists for <b>${email}</b>, a reset link is on its way. New to CoopFund? <a href="signup.html" style="text-decoration:underline">Become a member</a>.</div>`});}
  if(page==="contact.html"){$("#contactForm").addEventListener("submit",e=>{e.preventDefault();
    if($("#message").value.trim().length<10){$("#err").textContent="Please write a little more so we can help";return}
    const ref="CF-MSG-"+Math.floor(10000+Math.random()*89999);
    $("#result").innerHTML=`<div class="notice">Thank you — your message is with our ${$("#topic").value.toLowerCase()} team. Reference <b>${ref}</b>. We reply within two working days.</div>`;
    e.target.reset();toast("Message sent · "+ref)});}
  if(page==="join.html"){$("#joinForm").addEventListener("submit",e=>{e.preventDefault();
    if(!/^01[3-9]\d{8}$/.test($("#phone").value.trim())){$("#err").textContent="Enter an 11-digit mobile number starting 01";return}
    $("#result").innerHTML=`<div class="notice">Thank you, <b>${$("#name").value.trim().split(" ")[0]}</b>. A field officer from ${$("#district").value} will call ${$("#phone").value.trim()} within two working days to invite you to the nearest group meeting. Bring your NID card and two photos.</div>`;
    toast("Membership interest registered")});}
  if(page==="dashboard.html")initDashboard();
}
function groupCard(g){return `<article class="card"><div class="card-body"><span class="tag">${g.district} · ${g.area}</span><h3>${g.name}</h3><p class="meta">🗓 Meets ${g.day} at ${g.time}<br>👥 ${g.members} members · ${g.seats} seats open<br>Group leader: ${g.leader}</p><div class="progress"><i style="width:${g.members/30*100}%"></i></div><div class="card-foot"><button class="btn small" onclick="joinGroup('${g.id}')" ${g.seats<=0?"disabled":""}>${g.seats>0?"Request to join":"Group full"}</button></div></div></article>`}
function storyCard(s){return `<article class="card"><img src="${s.img}" alt="${s.name}"><div class="card-body"><span class="tag">${s.loan}</span><h3>${s.title}</h3><p>“${s.text}”</p><div class="person"><img src="${s.img}" alt=""><div><b>${s.name}</b><br><span class="meta">${s.place}</span></div></div></div></article>`}
function initCalc(){
  const loanBtn=$("#tabLoan"),saveBtn=$("#tabSave");if(!loanBtn)return;
  const show=which=>{loanBtn.classList.toggle("active",which==="loan");saveBtn.classList.toggle("active",which==="save");
    $("#calcLoan").style.display=which==="loan"?"grid":"none";$("#calcSave").style.display=which==="save"?"grid":"none"};
  loanBtn.onclick=()=>show("loan");saveBtn.onclick=()=>show("save");
  const updLoan=()=>{const amt=+$("#cAmt").value,weeks=+$("#cWeeks").value,rate=+$("#cRate").value;
    $("#cAmtVal").textContent=fmt(amt);$("#cWeeksVal").textContent=weeks+" weeks";
    const total=amt*(1+(rate/100)*(weeks/52)/2),wk=total/weeks;
    $("#cLoanOut").innerHTML=`<div class="meta" style="color:#cfe3d2">Weekly instalment</div><div class="big">${fmt(wk)}</div><table><tr><td>You receive</td><td>${fmt(amt)}</td></tr><tr><td>Service charge (${rate}% declining)</td><td>${fmt(total-amt)}</td></tr><tr><td>Total repayable</td><td>${fmt(total)}</td></tr><tr><td>Processing fee (1%, max ৳1,000)</td><td>${fmt(Math.min(1000,amt*.01))}</td></tr></table>`};
  const updSave=()=>{const m=+$("#sAmt").value,years=+$("#sYears").value,rate=+$("#sRate").value;
    $("#sAmtVal").textContent=fmt(m)+" / month";$("#sYearsVal").textContent=years+(years>1?" years":" year");
    const r=rate/100/12,n=years*12,fv=m*((Math.pow(1+r,n)-1)/r)*(1+r);
    $("#cSaveOut").innerHTML=`<div class="meta" style="color:#cfe3d2">You could receive</div><div class="big">${fmt(fv)}</div><table><tr><td>You deposit</td><td>${fmt(m*n)}</td></tr><tr><td>Profit at ${rate}%</td><td>${fmt(fv-m*n)}</td></tr><tr><td>Monthly deposit</td><td>${fmt(m)}</td></tr></table>`};
  ["cAmt","cWeeks","cRate"].forEach(id=>$("#"+id).addEventListener("input",updLoan));
  ["sAmt","sYears","sRate"].forEach(id=>$("#"+id).addEventListener("input",updSave));
  updLoan();updSave();
}
function initDashboard(){
  const u=currentUser();
  if(!u){location.href="login.html?next=dashboard.html";return}
  const render=()=>{
    const u=currentUser();
    $("#dashName").textContent=u.name;$("#dashMeta").textContent="Member no. "+u.memberNo+" · "+u.district+" district · member since "+u.joined;
    $("#balSavings").textContent=fmt(u.savingsBal);$("#balShares").textContent=fmt(u.shares);$("#balDividend").textContent=fmt(u.dividend);
    if(u.loan&&u.loan.outstanding>0){$("#loanBox").innerHTML=`<h3>${u.loan.name}</h3><p class="meta">Principal ${fmt(u.loan.principal)} · weekly instalment ${fmt(u.loan.weekly)} · next due ${u.loan.nextDue}</p><div class="progress"><i style="width:${u.loan.paidWeeks/u.loan.totalWeeks*100}%"></i></div><p class="meta">${u.loan.paidWeeks} of ${u.loan.totalWeeks} instalments paid · outstanding <b>${fmt(u.loan.outstanding)}</b></p><button class="btn terra" id="payBtn">Pay this week's ${fmt(u.loan.weekly)}</button>`;
      $("#payBtn").onclick=()=>{updateUser(x=>{x.loan.outstanding=Math.max(0,x.loan.outstanding-x.loan.weekly);x.loan.paidWeeks++;x.transactions.unshift({date:today(),type:"Loan instalment paid (week "+x.loan.paidWeeks+")",amount:-x.loan.weekly,balance:x.savingsBal})});toast("Instalment paid — thank you");render()};}
    else $("#loanBox").innerHTML=`<h3>No active loan</h3><p class="meta">Your last loan is fully repaid. Members in good standing can apply again any time.</p><a class="btn" href="loans.html">Browse loans</a>`;
    $("#txTable").innerHTML=u.transactions.map(t=>`<tr><td>${t.date}</td><td>${t.type}</td><td style="color:${t.amount<0?"var(--terra)":"var(--green2)"};font-weight:700">${t.amount<0?"−":"+"}${fmt(Math.abs(t.amount))}</td><td>${fmt(t.balance)}</td></tr>`).join("");
    $("#appList").innerHTML=u.applications.length?u.applications.map((a,i)=>`<tr><td>${a.ref}</td><td>${a.name}</td><td>${fmt(a.amount)}</td><td>${a.date}</td><td><span class="pill warn">${a.status}</span></td><td>${a.status.includes("review")?`<button class="btn small alt" data-cancel="${i}">Withdraw</button>`:""}</td></tr>`).join(""):`<tr><td colspan="6" class="empty">No loan applications yet. <a href="loans.html" style="text-decoration:underline">Apply for a loan</a></td></tr>`;
    $$("[data-cancel]").forEach(b=>b.onclick=()=>{updateUser(x=>x.applications[+b.dataset.cancel].status="Withdrawn by member");toast("Application withdrawn");render()});
    $("#saveList").innerHTML=u.savingsAccounts.map(s=>`<tr><td>${s.name}</td><td>${fmt(s.amount)}</td><td>${s.freq}</td><td>${s.opened}</td></tr>`).join("");
    $("#groupList").innerHTML=(u.groupRequests.length?u.groupRequests.map(g=>`<tr><td>${g.name}</td><td>${g.district}</td><td>${g.date}</td><td><span class="pill warn">${g.status}</span></td></tr>`).join(""):`<tr><td colspan="4" class="empty">No group join requests. <a href="groups.html" style="text-decoration:underline">Find your samiti</a></td></tr>`)
      +(u.bookings.length?u.bookings.map(b=>`<tr><td>🎓 ${b.name}</td><td>${b.place}</td><td>${b.when}</td><td><span class="pill">Seat booked</span></td></tr>`).join(""):"");
    $("#notifList").innerHTML=u.notifications.map((n,i)=>`<div style="display:flex;gap:12px;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)"><div>${n.read?"":"<span class='pill'>New</span> "}${n.text}<br><span class="meta">${n.date}</span></div>${n.read?"":`<button class="btn small alt" data-read="${i}">Mark read</button>`}</div>`).join("");
    $$("[data-read]").forEach(b=>b.onclick=()=>{updateUser(x=>x.notifications[+b.dataset.read].read=true);render()});
    $("#profileName").value=u.name;$("#profilePhone").value=u.phone;$("#profileDistrict").value=u.district;
  };
  render();
  $("#depositForm").addEventListener("submit",e=>{e.preventDefault();const amt=+$("#depAmt").value;
    if(amt<50){toast("Minimum deposit is ৳50");return}
    updateUser(u=>{u.savingsBal+=amt;u.transactions.unshift({date:today(),type:"Savings deposit ("+$("#depMethod").value+")",amount:amt,balance:u.savingsBal})});
    toast(fmt(amt)+" deposited to your savings");e.target.reset();render()});
  $("#withdrawForm").addEventListener("submit",e=>{e.preventDefault();const amt=+$("#wdAmt").value;const u=currentUser();
    if(amt<100){toast("Minimum withdrawal is ৳100");return}
    if(amt>u.savingsBal){toast("That is more than your savings balance of "+fmt(u.savingsBal));return}
    updateUser(x=>{x.savingsBal-=amt;x.transactions.unshift({date:today(),type:"Savings withdrawal ("+$("#wdMethod").value+")",amount:-amt,balance:x.savingsBal})});
    toast(fmt(amt)+" withdrawal sent to your "+$("#wdMethod").value);e.target.reset();render()});
  $("#shareForm").addEventListener("submit",e=>{e.preventDefault();const n=+$("#shareCount").value;const cost=n*1000;const u=currentUser();
    if(n<1){toast("Buy at least 1 share");return}
    if(cost>u.savingsBal){toast("You need "+fmt(cost)+" in savings to buy "+n+" shares");return}
    updateUser(x=>{x.savingsBal-=cost;x.shares+=cost;x.transactions.unshift({date:today(),type:"Share purchase ("+n+" shares)",amount:-cost,balance:x.savingsBal})});
    toast(n+" shares added — you now own "+fmt(currentUser().shares)+" in CoopFund");render()});
  $("#profileForm").addEventListener("submit",e=>{e.preventDefault();
    if(!/^01[3-9]\d{8}$/.test($("#profilePhone").value.trim())){toast("Enter an 11-digit mobile number starting 01");return}
    updateUser(u=>{u.name=$("#profileName").value.trim();u.phone=$("#profilePhone").value.trim();u.district=$("#profileDistrict").value});
    toast("Profile updated");render()});
  $("#csvBtn").onclick=()=>{const u=currentUser();
    const csv="Date,Description,Amount,Balance\n"+u.transactions.map(t=>[t.date,'"'+t.type+'"',t.amount,t.balance].join(",")).join("\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="coopfund-statement.csv";a.click();toast("Statement downloaded")};
  $("#logoutBtn").onclick=()=>{localStorage.removeItem(SESSION_KEY);toast("Logged out — see you at the next group meeting");setTimeout(()=>location.href="index.html",700)};
}
