const EN={skip:"Skip to content",menu:"Menu","nav.about":"About","nav.culture":"Culture","nav.pillars":"Pillars","nav.believe":"Beliefs","nav.member":"Join us","nav.visit":"Visit","nav.login":"Sign in","foot.app":"Get the Worship app",
"hero.tag":"Grow in Christ. Make disciples. All for the glory of God.","hero.visit":"Visit us","hero.pillars":"Our pillars",
"about.h":"Who we are","about.p.h":"Purpose","about.p":"We exist to glorify God, preach the Gospel, make new disciples and lead them to spiritual maturity.",
"about.v.h":"Vision","about.v":"To be a church of mature disciples who preach the Gospel and make new disciples for the glory of God.",
"about.m.h":"Mission in practice","about.m":"To proclaim the Gospel, faithfully teach the Scriptures, welcome and care for people, cultivate fellowship, develop spiritual maturity and equip every disciple to serve and make new disciples.",
"cult.h":"Our culture","c1.h":"Christ at the center","c1":"Our message, our worship and our decisions point to Jesus.","c2.h":"The Bible as our foundation","c2":"We teach and live out the Word.",
"c3.h":"Prayer and dependence on the Spirit","c3":"We seek direction and power from God.","c4.h":"Family and welcome","c4":"We receive people with love and walk together.",
"c5.h":"Maturity and multiplication","c5":"Every disciple grows to disciple others.","c6.h":"Generosity and service","c6":"We use our gifts and resources for the good of others and the spread of the Gospel.",
"pil.h":"Five pillars","pil.lead":"What sustains our life as a church.",
"p1.h":"Worship and doxology","p1":"We exist for the glory of God. We worship in spirit and in truth, with reverence, joy, prayer and Christ at the center.","p1.r":"John 4:23–24; Rom 11:36; Col 3:16–17",
"p2.h":"Discipleship and biblical teaching","p2":"We faithfully preach and teach the Scriptures to form Christians who know, obey and become like Jesus.","p2.r":"Matt 28:19–20; 2 Tim 3:16–17; Eph 4:11–16",
"p3.h":"Fellowship","p3":"We live as a family of faith, sharing life, praying, caring for one another and practicing brotherly love.","p3.r":"Acts 2:42–47; John 13:34–35; Gal 6:2",
"p4.h":"Service","p4":"Every member is called to serve willingly according to their gifts, with humility and responsibility, inside and outside the church.","p4.r":"1 Pet 4:10; 1 Cor 12:4–7; Mark 10:45",
"p5.h":"Evangelism and missions","p5":"We proclaim Christ near and far, make disciples of all nations and support missionaries.","p5.r":"Matt 28:18–20; Acts 1:8; Rom 10:14–15",
"bel.h":"What we believe","bel.lead":"A brief summary of our faith:","b1":"The Triune God","b2":"The Scriptures","b3":"Jesus Christ","b4":"Salvation by grace through faith","b5":"The Holy Spirit and spiritual gifts","b6":"The Church","b7":"Water baptism","b8":"The Lord's Supper","b9":"The return of Christ",
"mem.h":"Become a member","mem.lead":"The path to membership at Colheita Church.",
"s1.h":"Get to know the church","s1":"Attend our services, meet the community and let us know you're interested.",
"s2.h":"Coffee with the pastors","s2":"An informal meeting about the church's history, vision, mission and five pillars.",
"s3.h":"Membership meeting","s3":"A meeting of about one hour on a Monday, presenting our confession of faith, members' rights and responsibilities, and the membership covenant.",
"s4.h":"Pastoral conversation","s4":"A simple, personal conversation about your testimony, your faith and baptism.",
"s5.h":"Reception","s5":"Sign the covenant and be presented to the church during a service.",
"vis.h":"Visit us","vis.lead":"It would be a joy to welcome you and your family.","v1.h":"Address","v1":"94 Whiting St, Unit C, Plainville, CT","v1n":"Services at this address starting Sunday, November 29, 2026.","v1f":"94 Whiting St, Unit C, Plainville, CT","dir":"Get directions","n.h":"New address!","n.t":"Starting Sunday, November 29, our services will be at 94 Whiting St, Unit C, Plainville, CT","n.l":"See details","v2.h":"Services","v2":"[Service times]","v3.h":"Contact","v3":"[Phone] · [Email]","v4":"[Social media]"};
const els=[...document.querySelectorAll("[data-i18n]")];els.forEach(e=>e.dataset.pt=e.textContent);
const mb=document.querySelector(".menu-btn");mb.dataset.pt="Menu";
function setLang(l){l=l==="en"?"en":"pt";els.forEach(e=>{e.textContent=l==="en"?(EN[e.dataset.i18n]??e.dataset.pt):e.dataset.pt});
document.documentElement.lang=l==="en"?"en":"pt-BR";mb.setAttribute("aria-label",l==="en"?EN.menu:"Menu");
document.title=l==="en"?"Colheita Church":"Igreja Colheita";
document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
try{localStorage.setItem("lang",l)}catch(e){}}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
const q=new URLSearchParams(location.search).get("lang");let s=null;try{s=localStorage.getItem("lang")}catch(e){}
setLang(q||s||"pt");
const menu=document.getElementById("menu");mb.onclick=()=>{const o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
menu.querySelectorAll("a").forEach(a=>a.onclick=()=>{menu.classList.remove("open");mb.setAttribute("aria-expanded",false)});
document.getElementById("yr").textContent=new Date().getFullYear();
