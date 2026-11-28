/* ===== Supabase settings: paste YOUR values (Project Settings > API) =====
   Use the Project URL and the anon / publishable key ONLY. Never put a service_role or secret key in this file. */
var SUPABASE_URL='https://eazqyorcscucibpbqhpg.supabase.co/rest/v1/';
var SUPABASE_ANON_KEY='sb_publishable_sGzmv5i0QcRlxK6ooqMgEQ_LtEX2Gdj';

var ROLE={B:'Batter',W:'Wicketkeeper',A:'All-rounder',P:'Bowler'};
var TEAMS=[["CSK","Chennai Super Kings","#F2C300","#1A1400"],["MI","Mumbai Indians","#0B4EA2","#fff"],["RCB","Royal Challengers","#D3202A","#fff"],["KKR","Kolkata Knight Riders","#4B2E83","#fff"],["DC","Delhi Capitals","#3A8DDE","#06223F"],["SRH","Sunrisers Hyderabad","#F26A21","#1A0A00"],["RR","Rajasthan Royals","#E83E8C","#fff"],["PBKS","Punjab Kings","#8C1D3A","#fff"],["GT","Gujarat Titans","#1C2F4A","#fff"],["LSG","Lucknow Super Giants","#00A6B5","#00262B"]];
var START=TEAMS.map(function(){return 12500}),MAXSQ=25;
var players=[["Jos Buttler","W",200],["Rashid Khan","P",200],["Jasprit Bumrah","P",200],["Hardik Pandya","A",200],["Suryakumar Yadav","B",200],["Rishabh Pant","W",200],["Shubman Gill","B",200],["KL Rahul","W",200],["Mohammed Shami","P",150],["Yuzvendra Chahal","P",150],["Arshdeep Singh","P",150],["Ravindra Jadeja","A",150],["Andre Russell","A",150],["Sunil Narine","A",150],["Travis Head","B",150],["Heinrich Klaasen","W",150],["Pat Cummins","P",200],["Mitchell Starc","P",200],["Sanju Samson","W",150],["Ruturaj Gaikwad","B",150],["Tilak Varma","B",100],["Axar Patel","A",100],["Kuldeep Yadav","P",100],["Nicholas Pooran","W",150]].map(function(a){return{name:a[0],role:a[1],base:a[2]}});
(function(){var DATA={
CSK:"MS Dhoni,W2;Ruturaj Gaikwad,B1;Sanju Samson,W1;Shivam Dube,A2;Ayush Mhatre,B4;Urvil Patel,W5;Ramakrishna Ghosh,A6;Shreyas Gopal,A5;Anshul Kamboj,P4;Gurjapneet Singh,P6;Mukesh Choudhary,P5;Khaleel Ahmed,P3;Sarfaraz Khan,B4;Kartik Sharma,W6;Prashant Veer,A6;Aman Khan,A5;Rahul Chahar,P3;*Dewald Brevis,B2;*Jamie Overton,A3;*Nathan Ellis,P3;*Noor Ahmad,P2;*Matthew Short,A3;*Zak Foulkes,P4;*Akeal Hosein,A2;*Matt Henry,P2",
MI:"*Allah Ghazanfar,P3;Ashwani Kumar,P5;*Corbin Bosch,A3;Deepak Chahar,P2;Hardik Pandya,A1;Jasprit Bumrah,P1;Mayank Markande,P3;*Mitchell Santner,A2;Naman Dhir,A4;Raghu Sharma,P5;Raj Angad Bawa,A4;Robin Minz,W4;Rohit Sharma,B1;*Ryan Rickelton,W2;Shardul Thakur,A2;*Sherfane Rutherford,A2;Suryakumar Yadav,B1;Tilak Varma,B2;*Trent Boult,P1;*Will Jacks,A2;Danish Malewar,B6;*Quinton de Kock,W2;Atharva Ankolekar,A6;Mayank Rawat,A6;Mohammad Izhar,P6",
RCB:"Abhinandan Singh,P6;Bhuvneshwar Kumar,P2;Devdutt Padikkal,B3;*Jacob Bethell,A2;Jitesh Sharma,W3;*Josh Hazlewood,P1;Krunal Pandya,A2;*Nuwan Thushara,P4;*Phil Salt,W2;Rajat Patidar,B2;Rasikh Dar,P4;*Romario Shepherd,A2;Suyash Sharma,P4;Swapnil Singh,A5;*Tim David,B2;Virat Kohli,B1;Yash Dayal,P3;Vihaan Malhotra,A6;*Jordan Cox,W4;Venkatesh Iyer,A2;Satvik Deswal,B6;Mangesh Yadav,P5;Vicky Ostwal,A6;Kanishk Chouhan,A6;*Jacob Duffy,P2",
KKR:"Ajinkya Rahane,B3;Angkrish Raghuvanshi,B3;Anukul Roy,A5;Harshit Rana,P3;Manish Pandey,B4;Ramandeep Singh,A4;Rinku Singh,B2;*Rovman Powell,B2;*Sunil Narine,A1;Umran Malik,P3;Vaibhav Arora,P4;Varun Chakaravarthy,P2;Rahul Tripathi,B4;*Finn Allen,W3;Tejasvi Singh,W6;*Tim Seifert,W3;*Cameron Green,A1;Sarthak Ranjan,B6;Daksh Kamra,W6;*Rachin Ravindra,A2;Prashant Solanki,P6;*Matheesha Pathirana,P1;Kartik Tyagi,P6;*Mustafizur Rahman,P2;Akash Deep,P3",
SRH:"Abhishek Sharma,A1;Aniket Verma,B5;*Brydon Carse,P3;*Eshan Malinga,P4;Harsh Dubey,A5;Harshal Patel,P3;*Heinrich Klaasen,W1;Ishan Kishan,W2;Jaydev Unadkat,P4;*Kamindu Mendis,A3;Nitish Kumar Reddy,A2;*Pat Cummins,P1;Smaran Ravichandran,B5;*Travis Head,B1;Zeeshan Ansari,P5;Salil Arora,W4;Shivang Kumar,A6;*Liam Livingstone,A2;*Jack Edwards,A3;Amit Kumar,P6;Krains Fuletra,P6;Sakib Hussain,P6;Onkar Tarmale,P6;Praful Hinge,P6;Shivam Mavi,P4",
LSG:"Abdul Samad,B4;*Aiden Markram,B2;Akash Singh,P5;Arjun Tendulkar,A6;Arshin Kulkarni,A5;Avesh Khan,P3;Ayush Badoni,B4;Digvesh Rathi,P5;Himmat Singh,B5;Manimaran Siddharth,P5;*Matthew Breetzke,B3;Mayank Yadav,P3;Mohammed Shami,P2;*Mitchell Marsh,A1;Mohsin Khan,P5;*Nicholas Pooran,W1;Prince Yadav,P5;Rishabh Pant,W1;Shahbaz Ahmed,A4;Akshat Raghuwanshi,B6;Mukul Choudhary,W6;*Josh Inglis,W3;*Wanindu Hasaranga,A2;*Anrich Nortje,P2;Naman Tiwari,P6",
DC:"Abhishek Porel,W4;Ajay Mandal,A6;Ashutosh Sharma,B4;Axar Patel,A1;*Dushmantha Chameera,P3;Karun Nair,B4;KL Rahul,W1;Kuldeep Yadav,P2;Madhav Tiwari,A6;*Mitchell Starc,P1;Mukesh Kumar,P3;Nitish Rana,B3;Sameer Rizvi,B4;T Natarajan,P3;Tripurana Vijay,A6;*Tristan Stubbs,W2;Vipraj Nigam,A5;*David Miller,B2;*Pathum Nissanka,B2;Sahil Parakh,B6;Prithvi Shaw,B4;*Ben Duckett,B2;Auqib Nabi Dar,P3;*Kyle Jamieson,P2;*Lungi Ngidi,P2",
RR:"Dhruv Jurel,W3;*Donovan Ferreira,W3;*Jofra Archer,P1;*Kwena Maphaka,P3;*Lhuan-dre Pretorius,W3;*Nandre Burger,P3;Ravindra Jadeja,A1;Riyan Parag,A2;*Sam Curran,A1;Sandeep Sharma,P4;*Shimron Hetmyer,B2;Shubham Dubey,B5;Tushar Deshpande,P4;Vaibhav Suryavanshi,B4;Yashaswi Jaiswal,B1;Yudhvir Charak,P5;Aman Rao,B6;Ravi Singh,W6;Ravi Bishnoi,P2;Yash Raj Punja,P6;Vignesh Puthur,P5;Sushant Mishra,P6;Brijesh Sharma,P6;*Adam Milne,P2;Kuldeep Sen,P5",
GT:"Anuj Rawat,W5;*Glenn Phillips,A2;Gurnoor Singh Brar,P5;Ishant Sharma,P4;Jayant Yadav,A5;*Jos Buttler,W1;*Kagiso Rabada,P1;Kumar Kushagra,W5;Manav Suthar,P5;Mohammed Siraj,P2;Arshad Khan,A5;Nishant Sindhu,A5;Prasidh Krishna,P3;Sai Kishore,P4;Rahul Tewatia,A4;*Rashid Khan,P1;Sai Sudharsan,B2;Shahrukh Khan,B4;Shubman Gill,B1;Washington Sundar,A3;*Tom Banton,W3;*Jason Holder,A2;Ashok Sharma,P6;Prithvi Raj,P6;*Luke Wood,P4",
PBKS:"Arshdeep Singh,P2;*Azmatullah Omarzai,A3;Harnoor Pannu,B6;Harpreet Brar,A5;*Lockie Ferguson,P2;*Marco Jansen,A2;*Marcus Stoinis,A2;*Mitch Owen,B3;Musheer Khan,A5;Nehal Wadhera,B4;Prabhsimran Singh,W4;Priyansh Arya,B5;Pyla Avinash,B6;Shashank Singh,A4;Shreyas Iyer,B1;Suryansh Shedge,A6;Vishnu Vinod,W6;Vyshak Vijaykumar,P5;*Xavier Bartlett,P4;Yash Thakur,P5;Yuzvendra Chahal,P2;*Cooper Connolly,A3;Pravin Dubey,P6;Vishal Nishad,P6;*Ben Dwarshuis,P3"
},TB={1:200,2:150,3:100,4:75,5:50,6:30};
players=[];
Object.keys(DATA).forEach(function(c){DATA[c].split(';').forEach(function(e){var f=e.charAt(0)==='*';if(f)e=e.slice(1);players.push({name:e.slice(0,-3),role:e.slice(-2,-1),base:TB[e.slice(-1)],os:f,team:c,set:setOf(f,e.slice(-2,-1))})})});

})();
var teams,cs=2,rt=0,bid=0,lead=-1,hist=[],unsold=[],tab='a',last='',role=null,R='',V=0,uid=null,user=null,db=null,own={},NM={},US=[],pb=0,pd=0,BASEN=players.length,seed=Math.floor(Math.random()*1e9);rank(seed);
function mk(){return TEAMS.map(function(t,k){return{c:t[0],n:t[1],bg:t[2],fg:t[3],purse:START[k],squad:[]}})}
teams=mk();
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(l){return l>=100?'₹'+l/100+' Cr':'₹'+l+' L'}
function inc(l){return l<100?10:l<200?20:l<500?25:50}
function left(s){return players.filter(function(p){return p.set===s&&!p.done}).sort(function(a,b){return a.rk-b.rk})}
function cur(){if(R)return CI>=0?players[CI]:undefined;for(var n=0,s=cs;n<6;n++,s=s===7?2:s+1){var L=left(s);if(L.length){cs=s;return L[0]}}}
function nxt(){return lead<0?cur().base:bid+inc(bid)}
function osc(t){return t.squad.filter(function(s){return s.os}).length}
function can(t,k){return k===lead||(mine(k)&&t.purse>=nxt()&&t.squad.length<MAXSQ&&(!cur().os||osc(t)<8))}
function bidFor(k){if(role==='member'){req({t:'bid',k:k});return}if(k===lead)return;hist.push({bid:bid,lead:lead});var n=nxt();bid=n;lead=k;commit()}
function undo(){var h=hist.pop();if(h){bid=h.bid;lead=h.lead;commit()}}
function advance(){cur().done=true;bid=0;lead=-1;hist=[];commit()}
function sold(){if(lead<0)return;var t=teams[lead],p=cur();t.purse-=bid;t.squad.push({n:p.name,r:p.role,p:bid,os:p.os});last='Sold: '+p.name+' to '+t.c+' for '+fmt(bid);advance()}
function passLot(){var p=cur();unsold.push(p);last='Unsold: '+p.name;advance()}
function fresh(){teams=mk();players.forEach(function(p){p.done=false;p.ret=false});cs=2;bid=0;lead=-1;hist=[];unsold=[];last=''}
function restart(){fresh();commit()}
function addPlayer(){var n=document.getElementById('pn').value.trim();if(!n){document.getElementById('pe').textContent='Enter a player name first.';return}
players.push({name:n,role:document.getElementById('pr').value,base:+document.getElementById('pb').value,os:document.getElementById('pc').value==='1'});var q=players[players.length-1];q.set=setOf(q.os,q.role);rank(seed);last='Added: '+n+' ('+SETS[q.set-1]+')';tab='a';commit()}
function auction(){
 var p=cur();
 if(R&&ST==='lobby')return lobbyCard();if(!p){var spent=teams.reduce(function(s,t,k){return s+START[k]-t.purse},0),cnt=teams.reduce(function(s,t){return s+t.squad.length},0);
  return '<div class="card"><h2 style="margin:0 0 6px">Auction complete</h2><p>'+cnt+' players sold for '+fmt(spent)+' in total. '+unsold.length+' went unsold.</p><p class="muted">Check each squad in the Squads tab, or add more players.</p>'+(role==='member'?'':'<div class="row"><button class="btn pri" onclick="restart()">Start again</button></div>')+'</div>'}
 var L=lead>=0?teams[lead]:null;
 var st=L?'background:'+L.bg+';color:'+L.fg+';border-color:transparent':'';
 var h=voiceBar()+mycard()+(last?'<p class="last">'+esc(last)+'</p>':'');
 h+='<section class="lot" style="'+st+'"><p>'+ROLE[p.role]+', '+(p.os?'overseas':'Indian')+(p.team?', IPL 2026: '+p.team:'')+', base price '+fmt(p.base)+'</p><h2>'+esc(p.name)+'</h2><div class="bid">'+fmt(L?bid:p.base)+'</div>'+(R&&L&&DLs?'<div class="cd" id="cd">'+cdText()+'</div>':'')+'<p>'+(L?esc(L.n)+' leads':'No bids yet. Tap a team to open at the base price.')+'</p></section>';
 h+='<p class="hint">Next bid: '+fmt(nxt())+(p.os?'. Teams with 8 overseas players can’t bid.':'')+'</p><div class="teams">';
 teams.forEach(function(t,k){h+='<button class="team'+(k===lead?' lead':'')+'" style="background:'+t.bg+';color:'+t.fg+'"'+(can(t,k)?'':' disabled')+' aria-label="Bid for '+esc(t.n)+'" onclick="bidFor('+k+')"><b>'+t.c+'</b><span>'+fmt(t.purse)+' left</span></button>'});
 h+='</div>'+(role==='member'?'<p class="hint">The host decides when a player is sold. Tap your team to bid.</p>':'')+'<div class="row"'+(role==='member'?' style="display:none"':'')+'><button class="btn" onclick="undo()"'+(hist.length?'':' disabled')+'>Undo bid</button><button class="btn pri" onclick="sold()"'+(L?'':' disabled')+'>Sold'+(L?' to '+L.c:'')+'</button><button class="btn" onclick="passLot()">Unsold</button></div>';
 return h}
function squads(){
 var h='';
 teams.forEach(function(t,k){
  h+='<details><summary><i style="background:'+t.bg+'"></i>'+esc(t.n)+(own[k]?' ('+esc(own[k]===uid?'you':NM[own[k]]||'friend')+')':'')+'<em>'+t.squad.length+'/'+MAXSQ+' players, '+osc(t)+' overseas, spent '+fmt(START[k]-t.purse)+', '+fmt(t.purse)+' left</em></summary>';
  h+=t.squad.length?'<ul>'+t.squad.map(function(s){return'<li><span>'+esc(s.n)+' <span class="muted">('+ROLE[s.r]+(s.os?', overseas':'')+(s.ret?', retained':'')+')</span></span><b>'+fmt(s.p)+'</b></li>'}).join('')+'</ul>':'<p class="muted">No players bought yet.</p>';
  h+='</details>'});
 h+='<details><summary>Unsold players<em>'+unsold.length+'</em></summary>'+(unsold.length?'<ul>'+unsold.map(function(p,k){return'<li><span>'+esc(p.name)+' <span class="muted">('+fmt(p.base)+')</span></span><button class="btn" style="flex:none;min-height:36px;padding:4px 12px" onclick="rmUnsold('+k+')">Remove</button></li>'}).join('')+'</ul><button class="btn" style="width:100%;margin-bottom:12px" onclick="clearUnsold()">Remove all unsold</button>':'<p class="muted">Nobody unsold yet.</p>')+'</details>';
 return h}
var perr='';
function setPurse(k,v){var cr=parseFloat(v),t=teams[k];
 if(!(cr>=0)){perr='Enter the purse as a number in crore.';return render()}
 var l=Math.round(cr*100),spent=START[k]-t.purse;
 if(l<spent){perr=t.c+' has already spent '+fmt(spent)+', so the purse can’t go below that.';return render()}
 START[k]=l;t.purse=l-spent;perr=t.c+' purse set to '+fmt(l)+'.';commit()}
function setAll(){var cr=parseFloat(document.getElementById('pa').value);
 if(!(cr>=0)){perr='Enter the purse as a number in crore.';return render()}
 var l=Math.round(cr*100),skip=[];
 teams.forEach(function(t,k){var spent=START[k]-t.purse;if(l<spent){skip.push(t.c);return}START[k]=l;t.purse=l-spent});
 perr=skip.length?'Set the rest to '+fmt(l)+'. Skipped '+skip.join(', ')+' (already spent more).':'All teams now have a '+fmt(l)+' purse.';commit()}
function purses(){
 var h='<div class="card"><label for="pa" style="margin-top:0">Same purse for all teams (₹ Cr)</label><div class="row" style="margin-top:0"><input id="pa" type="number" inputmode="decimal" min="0" step="0.25" value="125"><button class="btn pri" style="flex:none;padding:12px 16px" onclick="setAll()">Apply to all</button></div><p class="muted" role="status">'+esc(perr)+'</p>';
 teams.forEach(function(t,k){h+='<div class="prow"><i style="background:'+t.bg+'"></i><div style="flex:1"><b>'+esc(t.n)+'</b><br><span class="muted">Spent '+fmt(START[k]-t.purse)+', left '+fmt(t.purse)+'</span></div><input type="number" inputmode="decimal" min="0" step="0.25" value="'+START[k]/100+'" aria-label="'+esc(t.n)+' purse in crore" style="width:96px" onchange="setPurse('+k+',this.value)"></div>'});
 return h+'</div>'}
var SETS=['Retention','Indian batters','Indian bowlers','Foreign batters','Foreign bowlers','Indian all-rounders','Foreign all-rounders'],RLIM=6;
function setOf(os,r){return r==='A'?(os?7:6):r==='P'?(os?5:3):(os?4:2)}
function chips(){return'<div class="sets">'+SETS.map(function(n,k){var s=k+1,c=s>1?left(s).length:0;return'<button class="set" aria-current="'+(s===cs&&s>1)+'"'+(s>1&&(!c||role==='member')?' disabled':'')+' onclick="goSet('+s+')">'+n+(s>1?' ('+c+')':'')+'</button>'}).join('')+'</div>'}
function goSet(s){if(s===1){tab='r';return render()}if(lead>=0){last='Finish or undo the current bid before changing set.';return render()}cs=s;bid=0;hist=[];commit()}
function rmUnsold(k){if(role==='member')return;var p=unsold.splice(k,1)[0];last='Removed: '+p.name;commit()}
function clearUnsold(){if(role==='member')return;unsold=[];last='Removed all unsold players.';commit()}
function rprice(p){return p.base>=200?1800:p.base>=150?1400:p.base>=100?1100:400}
function rcount(t){return t.squad.filter(function(s){return s.ret}).length}
function retain(x){if(role==='member'){req({t:'retain',k:rt,x:x});return}var p=players[x],t=teams[rt],c=rprice(p);p.done=true;p.ret=true;t.purse-=c;t.squad.push({n:p.name,r:p.role,p:c,os:p.os,ret:true});last='Retained: '+p.name+' by '+t.c+' for '+fmt(c);commit()}
function retention(){
 if(role==='member'){rt=myTeam();if(rt<0)return'<p class="hint">Pick your team in the Room tab first.</p>'}var t=teams[rt],h='<p class="hint">Retain up to '+RLIM+' players from a team’s IPL 2026 squad before the auction. Price is ₹18 Cr, ₹14 Cr, ₹11 Cr or ₹4 Cr, depending on the player. Players you don’t retain stay in the auction.</p>'+(last?'<p class="last">'+esc(last)+'</p>':'')+'<div class="teams">';
 teams.forEach(function(m,k){h+='<button class="team'+(k===rt?' lead':'')+'" style="background:'+m.bg+';color:'+m.fg+'" onclick="rt='+k+';render()"><b>'+m.c+'</b><span>'+rcount(m)+' retained</span></button>'});
 h+='</div><div class="card" style="margin-top:12px"><b>'+esc(t.n)+'</b>: '+rcount(t)+' of '+RLIM+' retained, '+fmt(t.purse)+' left';
 players.forEach(function(p,x){if(p.team!==t.c)return;var c=rprice(p),off=roff(t,p);
  h+='<div class="prow"><div style="flex:1"><b>'+esc(p.name)+'</b><br><span class="muted">'+ROLE[p.role]+', '+(p.os?'overseas':'Indian')+'</span></div>'+(p.done?'<span class="muted">'+(p.ret?'Retained':'Auctioned')+'</span>':'<button class="btn" style="flex:none;min-height:40px;padding:8px 12px"'+(off?' disabled':'')+' onclick="retain('+x+')">Retain '+fmt(c)+'</button>')+'</div>'});
 return h+'</div>'}
var LAST='',xt=0;
function mycard(){if(role!=='member')return'';var k=myTeam();if(k<0)return'<p class="hint">Pick your team in the Room tab to start bidding.</p>';var t=teams[k];
 return'<div class="mine" style="background:'+t.bg+';color:'+t.fg+'"><b>'+esc(t.n)+' (you)</b><div>Spent '+fmt(START[k]-t.purse)+', left '+fmt(t.purse)+'</div><div>'+t.squad.length+'/'+MAXSQ+' players, '+osc(t)+'/8 overseas'+(lead===k?', you lead at '+fmt(bid):'')+'</div></div>'+(t.squad.length?'<details><summary>Your players<em>'+t.squad.length+'</em></summary><ul>'+t.squad.map(function(s){return'<li><span>'+esc(s.n)+'</span><b>'+fmt(s.p)+'</b></li>'}).join('')+'</ul></details>':'')}
function exitTap(){var b=document.getElementById('ex');if(xt){clearTimeout(xt);xt=0;b.textContent='Exit';leave();return}b.textContent='Tap again to exit';xt=setTimeout(function(){xt=0;b.textContent='Exit'},4000)}
function rejoin(){join(LAST).catch(function(){LAST='';render()})}
function mine(k){return role!=='member'||own[k]===uid}
function myTeamOf(u){for(var k in own)if(own[k]===u)return+k;return-1}
function myTeam(){return myTeamOf(uid)}
function roff(t,p){return lead>=0||p.done||t.purse<rprice(p)||rcount(t)>=RLIM||t.squad.length>=MAXSQ||(p.os&&osc(t)>=8)}
function tabs(){var t=[['a','Auction'],['r','Retention'],['s','Squads']];if(role==='host')t.push(['n','Add player'],['p','Purses']);t.push(['c','Chat'+(R&&UN?' ('+UN+')':'')]);t.push(['o','Room']);return t}
function commit(){render()}
function rank(sd){var a=sd|0;players.forEach(function(p){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;p.rk=((t^t>>>14)>>>0)/4294967296})}
function solo(){role='host';R='';tab='a';render()}
function adder(){
 return '<div class="card"><label for="pn">Player name</label><input id="pn" type="text" autocomplete="off"><label for="pr">Role</label><select id="pr"><option value="B">Batter</option><option value="W">Wicketkeeper</option><option value="A">All-rounder</option><option value="P">Bowler</option></select><label for="pc">Player type</label><select id="pc"><option value="0">Indian</option><option value="1">Overseas</option></select><label for="pb">Base price</label><select id="pb"><option value="30">₹30 L</option><option value="50">₹50 L</option><option value="75">₹75 L</option><option value="100">₹1 Cr</option><option value="150">₹1.5 Cr</option><option value="200" selected>₹2 Cr</option></select><p id="pe" class="muted" role="alert"></p><div class="row"><button class="btn pri" onclick="addPlayer()">Add to auction</button></div></div>'}
function render(){document.getElementById('ex').hidden=!role;if(!role){document.getElementById('tabs').innerHTML='';document.getElementById('prog').textContent='';document.getElementById('view').innerHTML=landing();return}render0()}
function render0(){
 document.getElementById('prog').textContent=(cur()?'Set '+cs+' of 7: '+SETS[cs-1]+'. '+left(cs).length+' left in this set.':(R&&ST==='lobby'?'Lobby. Waiting for the host to start.':'All lots done.'))+(R?' Room '+R+(role==='host'?', you are the host.':'.'):'');
 drawTabs();
 document.getElementById('view').innerHTML=tab==='a'?chips()+auction():tab==='r'?retention():tab==='s'?squads():tab==='o'?room():tab==='c'?chatView():tab==='p'?purses():adder();if(tab==='c')scrollChat()}
/* ===== Supabase multiplayer layer ===== */
var sb=null,MSG=[],UN=0,DLs=0,SKEW=0,PH=-1,CL=0,LT=0,ANN=null,LM='',VOICE=ls('iplvoice')==='1',RID='',CI=-1,ST='',MEM=[],ONL={},CH=[],RT=0,ERR='',NAME='',INV='',BASE=players;
try{INV=(new URLSearchParams(location.search).get('room')||'').toUpperCase();if(!/^[A-Z2-9]{5}$/.test(INV))INV=''}catch(e){INV=''}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function applySnap(s){
 if(!s||!s.room||!s.state)return false;
 var P=s.players.map(function(p){return{_i:p.i,name:p.n,role:p.r,base:p.b,os:p.o,team:p.t,set:p.s,rk:p.k,st:p.st,to:p.to,price:p.p,done:p.st!=='pending',ret:p.st==='retained'}});
 players=P;ST=s.room.status;CI=s.state.player_idx==null?-1:s.state.player_idx;
 START=s.teams.map(function(t){return t.purse_start});
 teams=s.teams.map(function(t){return{c:t.code,n:t.name,bg:t.bg,fg:t.fg,purse:t.purse_left,squad:P.filter(function(p){return(p.st==='sold'||p.st==='retained')&&p.to===t.idx}).map(function(p){return{n:p.name,r:p.role,p:p.price,os:p.os,ret:p.st==='retained'}})}});
 unsold=P.filter(function(p){return p.st==='unsold'});
 cs=s.state.set_no;bid=s.state.bid;lead=s.state.lead_idx==null?-1:s.state.lead_idx;
 hist=new Array(s.state.bid_count);last=ERR||s.state.last_msg||'';ERR='';
 MEM=s.members;own={};NM={};MEM.forEach(function(m){NM[m.u]=m.n;if(m.t!=null)own[m.t]=m.u});
 role=s.room.host_id===uid?'host':'member';RID=s.room.id;var nd=s.state.bid_deadline?new Date(s.state.bid_deadline).getTime():0;if(nd!==DLs)PH=-1;DLs=nd;LM=s.state.last_msg||'';CL=0;voiceDiff();return true}
async function snap(){var r=await sb.rpc('room_snapshot',{p_room:RID});return !r.error&&applySnap(r.data)}
function refresh(){clearTimeout(RT);RT=setTimeout(function(){if(R)snap().then(function(ok){if(ok&&tab!=='c')render()})},120)}
function unwatch(){CH.forEach(function(c){sb.removeChannel(c)});CH=[];ONL={}}
function watch(){unwatch();var f='room_id=eq.'+RID,c=sb.channel('db:'+RID);
 ['auction_state','teams','players','room_members'].forEach(function(t){c.on('postgres_changes',{event:'*',schema:'public',table:t,filter:f},refresh)});
 c.on('postgres_changes',{event:'*',schema:'public',table:'rooms',filter:'id=eq.'+RID},refresh);
 c.on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:f},function(p){gotMsg(p.new)});c.subscribe(function(st){if(st==='SUBSCRIBED'){refresh();loadChat()}});
 var p=sb.channel('presence:'+RID,{config:{private:true,presence:{key:uid}}});
 p.on('presence',{event:'sync'},function(){ONL=p.presenceState();if(tab==='o')render()});
 p.subscribe(function(st){if(st==='SUBSCRIBED')p.track({n:NAME||ls('iplname')||'Player'})});
 CH=[c,p]}
async function enter(id,code){RID=id;R=code;tab='a';ls('iplroom',code);if(!(await snap())){leave();return false}MSG=[];UN=0;ANN=null;await syncTime();watch();render();return true}
async function join(c){var r=await sb.from('rooms').select('id,code').eq('code',c).maybeSingle();if(r.error||!r.data)throw 0;if(!(await enter(r.data.id,r.data.code)))throw 0}
function nameVal(){var n=(document.getElementById('nm').value||'').trim().slice(0,24),e=document.getElementById('ne');if(!n){e.textContent='Enter your name first.';return''}e.textContent='';ls('iplname',n);NAME=n;return n}
async function hostRoom(){var n=nameVal();if(!n)return;
 var r=await sb.rpc('create_room',{p_name:n,p_players:BASE.map(function(p){return{n:p.name,r:p.role,b:p.base,o:!!p.os,t:p.team||''}})});
 if(r.error){document.getElementById('ne').textContent=r.error.message;return}await enter(r.data.id,r.data.code)}
async function joinRoom(){var n=nameVal();if(!n)return;var c=(document.getElementById('jc').value||'').trim().toUpperCase(),e=document.getElementById('ne');
 if(!c){e.textContent='Enter the room code.';return}
 var r=await sb.rpc('join_room',{p_code:c,p_name:n});if(r.error){e.textContent=r.error.message;return}await enter(r.data.id,r.data.code)}
async function rpc(fn,a){var r=await sb.rpc(fn,a);if(r.error){ERR=perr=r.error.message}else perr='';refresh();return r.error?null:(r.data===null?true:r.data)}
function act(a,g){return rpc('host_action',{p_room:RID,p_action:a,p_args:g||{}})}
function startAuction(){return rpc('start_auction',{p_room:RID})}
function claim(k){return rpc('select_team',{p_room:RID,p_team:k})}
function free(k){return rpc('select_team',{p_room:RID,p_team:null})}
function release(k){return act('release',{team:k})}
function leave(){if(R)LAST=R;if(sb)unwatch();MSG=[];UN=0;ANN=null;DLs=0;role=null;R='';RID='';ls('iplroom',null);players=BASE;START=TEAMS.map(function(){return 12500});fresh();own={};CI=-1;ST='';render()}
function copyInvite(){var l=location.origin+location.pathname+'?room='+R;(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(function(){last='Invite link copied.';render()}).catch(function(){var i=document.getElementById('inv');if(i)i.select()})}
function lobbyCard(){var n=Object.keys(own).length;return'<div class="card"><b>Lobby</b><p class="muted">'+n+' of 10 teams picked. Use the Retention tab to retain players, then start the auction.</p>'+(role==='host'?'<div class="row"><button class="btn pri" onclick="startAuction()">Start auction</button></div>':'<p class="muted">Waiting for the host to start the auction.</p>')+'</div>'}
function landing(){var d=sb?'':' disabled',nm=esc(NAME||ls('iplname')||'');
 return(LAST&&sb?'<div class="card" style="margin-bottom:12px"><b>Room '+LAST+'</b><p class="muted">You left this room. You can go back in.</p><div class="row"><button class="btn pri" onclick="rejoin()">Back to room</button></div></div>':'')+
 '<div class="card"><label for="nm" style="margin-top:0">Your name</label><input id="nm" maxlength="24" autocomplete="nickname" value="'+nm+'"><p id="ne" class="muted" role="alert"></p></div>'+
 (INV?'<p class="hint">You were invited to room '+INV+'. Enter your name and tap Join room.</p>':'')+
 '<div class="card" style="margin-top:12px"><b>Host an auction</b><p class="muted">Get a room code and an invite link. Up to 10 friends can join, pick a team and bid from their own phones.</p><div class="row"><button class="btn pri" onclick="hostRoom()"'+d+'>Host a room</button></div></div>'+
 '<div class="card" style="margin-top:12px"><b>Join with a code</b><label for="jc">Room code</label><input id="jc" maxlength="5" autocapitalize="characters" autocomplete="off" value="'+INV+'"><div class="row"><button class="btn pri" onclick="joinRoom()"'+d+'>Join room</button></div></div>'+
 '<div class="card" style="margin-top:12px"><b>Play solo</b><p class="muted">Run the whole auction on this device. No room needed.</p><div class="row"><button class="btn" onclick="solo()">Play solo</button></div></div>'+
 (sb?'':'<p class="muted">Rooms are not set up yet. Add your Supabase URL and key at the top of script.js. Solo mode works without it.</p>')+'<p class="muted">App version: timer-v3</p>'}
function room(){var h='<div class="card">';
 if(!R)return h+'<b>Solo mode</b><p class="muted">Everything runs on this device.</p><div class="row"><button class="btn pri" onclick="leave()">Host or join a room</button></div></div>';
 var link=location.origin+location.pathname+'?room='+R,on=function(u){return'<span class="dot'+(ONL[u]?' on':'')+'"></span>'+(ONL[u]?'online':'offline')},bs='style="flex:none;min-height:40px;padding:8px 14px"';
 h+='<b>Room code: '+R+'</b><p class="muted">'+(role==='host'?'Share the code or the invite link. Each friend picks a team here and bids from their own phone. You control Sold, Unsold and the sets.':'Pick the team you want. The host runs the auction and decides when a player is sold.')+'</p>';
 h+='<label for="inv" style="margin-top:0">Invite link</label><div class="row" style="margin-top:0"><input id="inv" readonly value="'+esc(link)+'"><button class="btn pri" style="flex:none;padding:12px 16px" onclick="copyInvite()">Copy</button></div>';
 h+='<p class="muted">Status: '+ST+'. Friends: '+MEM.filter(function(m){return m.r==='member'}).length+' of 10.</p>';
 if(role==='host'&&ST==='lobby')h+='<div class="row"><button class="btn pri" onclick="startAuction()">Start auction</button></div>';
 teams.forEach(function(t,k){var o=own[k],b='';
  if(role==='member'&&!o&&myTeam()<0)b='<button class="btn" '+bs+' onclick="claim('+k+')">Pick</button>';
  else if(role==='member'&&o===uid)b='<button class="btn" '+bs+' onclick="free('+k+')">Leave team</button>';
  else if(role==='host'&&o)b='<button class="btn" '+bs+' onclick="release('+k+')">Release</button>';
  h+='<div class="prow"><i style="background:'+t.bg+'"></i><div style="flex:1"><b>'+esc(t.n)+'</b><br><span class="muted">'+(o?(o===uid?'You':esc(NM[o]||'A friend'))+', '+on(o):'Unclaimed')+'</span></div>'+b+'</div>'});
 h+='<p class="muted" style="margin-top:12px">Everyone in this room</p>'+MEM.map(function(m){return'<div class="prow"><div style="flex:1"><b>'+esc(m.n)+'</b>'+(m.u===uid?' (you)':'')+'<br><span class="muted">'+(m.r==='host'?'Host':m.t==null?'No team yet':esc(teams[m.t].n))+'</span></div><span class="muted">'+on(m.u)+'</span></div>'}).join('');
 return h+'<div class="row"><button class="btn" onclick="leave()">Leave room</button></div></div>'}
/* ===== Room chat ===== */
function msgHtml(m){var host=MEM.some(function(x){return x.u===m.user_id&&x.r==='host'});
 return'<div class="msg'+(m.user_id===uid?' me':'')+'"><small>'+esc(m.display_name)+(host?' (host)':'')+', '+new Date(m.created_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</small>'+esc(m.body)+'</div>'}
function msgsHtml(){return MSG.length?MSG.map(msgHtml).join(''):'<p class="muted">No messages yet. Say hello to your room.</p>'}
function scrollChat(){var b=document.getElementById('cm');if(b)b.scrollTop=b.scrollHeight}
function drawMsgs(){var b=document.getElementById('cm');if(b){b.innerHTML=msgsHtml();scrollChat()}}
function drawTabs(){if(tab==='c')UN=0;document.getElementById('tabs').innerHTML=tabs().map(function(x){return'<button class="tab" role="tab" aria-selected="'+(tab===x[0])+'" onclick="tab=\''+x[0]+'\';render()">'+x[1]+'</button>'}).join('')}
function gotMsg(m){if(!m||MSG.some(function(x){return x.id===m.id}))return;MSG.push(m);if(MSG.length>200)MSG.shift();if(tab==='c')drawMsgs();else if(m.user_id!==uid){UN++;drawTabs()}}
async function loadChat(){if(!sb||!RID)return;var r=await sb.from('messages').select('id,user_id,display_name,body,created_at').eq('room_id',RID).order('id',{ascending:false}).limit(100);if(r.error||!r.data)return;MSG=r.data.reverse();if(tab==='c')drawMsgs()}
function chatView(){if(!R)return'<div class="card"><b>Chat</b><p class="muted">Chat works inside a room, so you and your friends can talk during the auction. Host or join a room to use it.</p><div class="row"><button class="btn pri" onclick="leave()">Host or join a room</button></div></div>';return'<div class="chat" id="cm">'+msgsHtml()+'</div><div class="row" style="margin-top:0"><input id="ci" maxlength="300" placeholder="Type a message" autocomplete="off" onkeydown="if(event.key===\'Enter\')sendChat()"><button class="btn pri" style="flex:none;padding:12px 18px" onclick="sendChat()">Send</button></div><p id="ce" class="muted" role="alert"></p>'}
async function sendChat(){var i=document.getElementById('ci'),t=(i.value||'').trim();if(!t)return;var r=await rpc('send_message',{p_room:RID,p_body:t}),e=document.getElementById('ce');if(r===null){if(e)e.textContent=perr;ERR=''}else{i.value='';if(e)e.textContent='';loadChat()}i.focus()}
/* ===== Bid timer, auctioneer voice and mic ===== */
function secsLeft(){return Math.max(0,Math.ceil((DLs-(Date.now()+SKEW))/1000))}
function cdText(){var s=secsLeft();return s<=0?'Sold!':s<=3?'Going twice... '+s:s<=6?'Going once... '+s:s+'s left. Bid now'}
function syncTime(){var t0=Date.now();return sb.rpc('server_time').then(function(r){if(!r.error&&r.data)SKEW=new Date(r.data).getTime()-(t0+Date.now())/2})}
async function closeLot(){var r=await sb.rpc('close_expired_lot',{p_room:RID});CL=0;if(!r.error&&r.data)refresh()}
function tick(){if(!R||!DLs||lead<0||ST!=='live')return;var e=document.getElementById('cd'),s=secsLeft();if(e)e.textContent=cdText();
 var ph=s<=0?3:s<=3?2:s<=6?1:0;if(ph!==PH){PH=ph;if(ph===1)say('Going once');else if(ph===2)say('Going twice')}
 if(s<=0&&!CL&&Date.now()-LT>700){CL=1;LT=Date.now();setTimeout(closeLot,Math.random()*400)}}
function say(t,q){if(!VOICE||!window.speechSynthesis)return;try{if(!q)speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-IN';speechSynthesis.speak(u)}catch(e){}}
function amtSay(l){return l>=100?l/100+' crore':l+' lakh'}
function nextSay(){return'Next player: '+players[CI].name+', base price '+amtSay(players[CI].base)}
function voiceDiff(){var n={ci:CI,bid:bid,lead:lead,lm:LM};
 if(ANN&&VOICE){
  if(n.lm&&n.lm!==ANN.lm){say(n.lm.replace(/₹([\d.]+) Cr/g,'$1 crore').replace(/₹(\d+) L/g,'$1 lakh'));if(n.ci!==ANN.ci&&n.ci>=0)say(nextSay(),true)}
  else if(n.lead>=0&&(n.bid!==ANN.bid||n.lead!==ANN.lead))say(teams[n.lead].n+' bids '+amtSay(n.bid));
  else if(n.ci!==ANN.ci&&n.ci>=0)say(nextSay())}
 ANN=n}
function toggleVoice(){VOICE=!VOICE;ls('iplvoice',VOICE?'1':'0');if(VOICE)say('Auctioneer voice on');render()}
function micCmd(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;var rc=new SR(),m=document.getElementById('mt');rc.lang='en-IN';rc.interimResults=false;rc.maxAlternatives=3;
 rc.onresult=function(e){var t='';for(var i=0;i<e.results[0].length;i++)t+=' '+e.results[0][i].transcript;t=t.toLowerCase().trim();if(m)m.textContent='Heard: '+t;
  if(role==='host'){if(/unsold|pass/.test(t))passLot();else if(/sold|hammer/.test(t))sold();else if(/undo/.test(t))undo()}
  else if(/bid|raise|yes/.test(t)){var k=myTeam();if(k>=0&&cur()&&can(teams[k],k))bidFor(k)}};
 rc.onerror=function(e){if(m)m.textContent='Mic problem: '+e.error+'. Allow the microphone for this site.'};
 if(m)m.textContent='Listening... speak now';try{rc.start()}catch(e){}}
function voiceBar(){if(!R||!role)return'';var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 return'<div class="row" style="margin:0 0 10px"><button class="btn" onclick="toggleVoice()">Auctioneer voice: '+(VOICE?'on':'off')+'</button>'+(SR&&(role==='host'||myTeam()>=0)?'<button class="btn" onclick="micCmd()">Mic: say '+(role==='host'?'sold, unsold or undo':'bid')+'</button>':'')+'</div><p class="muted" id="mt"></p>'}
/* In a room every action goes through a database function; solo mode keeps the original local logic. */
function viaRoom(name,fn){var o=window[name];window[name]=function(){var a=[].slice.call(arguments);return R?fn.apply(null,[o].concat(a)):o.apply(null,a)}}
viaRoom('bidFor',function(o,k){return rpc('place_bid',{p_room:RID,p_team:k,p_amount:nxt()})});
viaRoom('undo',function(){return act('undo')});
viaRoom('sold',function(){return act('sold')});
viaRoom('passLot',function(){return act('unsold')});
viaRoom('goSet',function(o,s){return s===1||lead>=0?o(s):act('set',{set:s})});
viaRoom('setPurse',function(o,k,v){var cr=parseFloat(v);if(!(cr>=0)){perr='Enter the purse as a number in crore.';return render()}return act('purse',{team:k,lakhs:Math.round(cr*100)})});
viaRoom('setAll',function(){var cr=parseFloat(document.getElementById('pa').value);if(!(cr>=0)){perr='Enter the purse as a number in crore.';return render()}return act('purse_all',{lakhs:Math.round(cr*100)})});
viaRoom('retain',function(o,x){return rpc('retain_player',{p_room:RID,p_team:role==='member'?myTeam():rt,p_idx:players[x]._i})});
viaRoom('rmUnsold',function(o,k){return act('remove_unsold',{idx:unsold[k]._i})});
viaRoom('clearUnsold',function(){return act('clear_unsold')});
viaRoom('restart',function(){return act('restart')});
viaRoom('addPlayer',function(){var n=document.getElementById('pn').value.trim();if(!n){document.getElementById('pe').textContent='Enter a player name first.';return}tab='a';return act('add_player',{n:n,r:document.getElementById('pr').value,b:+document.getElementById('pb').value,o:document.getElementById('pc').value==='1'})});

render();
(async function(){
 try{if(window.supabase&&SUPABASE_URL.indexOf('YOUR')<0&&SUPABASE_ANON_KEY.indexOf('YOUR')<0){
  sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  var ses=(await sb.auth.getSession()).data.session;
  if(!ses){var a=await sb.auth.signInAnonymously();if(a.error)throw a.error;ses=a.data.session}
  uid=ses.user.id}}catch(e){sb=null;uid=null}
 var sc=ls('iplroom');if(sb&&sc){try{await join(sc)}catch(e){}}
 setInterval(tick,250);if(sb){document.addEventListener('visibilitychange',function(){if(!document.hidden&&R){refresh();loadChat()}});setInterval(function(){if(R&&!document.hidden){refresh();syncTime()}},20000)}
 render()})();
