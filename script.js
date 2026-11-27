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
function cur(){for(var n=0,s=cs;n<6;n++,s=s===7?2:s+1){var L=left(s);if(L.length){cs=s;return L[0]}}}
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
 if(!p){var spent=teams.reduce(function(s,t,k){return s+START[k]-t.purse},0),cnt=teams.reduce(function(s,t){return s+t.squad.length},0);
  return '<div class="card"><h2 style="margin:0 0 6px">Auction complete</h2><p>'+cnt+' players sold for '+fmt(spent)+' in total. '+unsold.length+' went unsold.</p><p class="muted">Check each squad in the Squads tab, or add more players.</p>'+(role==='member'?'':'<div class="row"><button class="btn pri" onclick="restart()">Start again</button></div>')+'</div>'}
 var L=lead>=0?teams[lead]:null;
 var st=L?'background:'+L.bg+';color:'+L.fg+';border-color:transparent':'';
 var h=mycard()+(last?'<p class="last">'+esc(last)+'</p>':'');
 h+='<section class="lot" style="'+st+'"><p>'+ROLE[p.role]+', '+(p.os?'overseas':'Indian')+(p.team?', IPL 2026: '+p.team:'')+', base price '+fmt(p.base)+'</p><h2>'+esc(p.name)+'</h2><div class="bid">'+fmt(L?bid:p.base)+'</div><p>'+(L?esc(L.n)+' leads':'No bids yet. Tap a team to open at the base price.')+'</p></section>';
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
function tabs(){var t=[['a','Auction'],['r','Retention'],['s','Squads']];if(role==='host')t.push(['n','Add player'],['p','Purses']);t.push(['o','Room']);return t}
function commit(){if(role==='member')return;V++;render();flush()}
function flush(){if(!db||!R)return;if(pb){pd=1;return}pb=1;var D=[],Rn=[],sq={};players.forEach(function(p,x){if(p.done)D.push(x);if(p.ret)Rn.push(x)});teams.forEach(function(t,k){sq[k]=t.squad});
 db.doc('rooms/'+R).set({host:uid,seed:seed,v:V,cs:cs,bid:bid,lead:lead,hist:hist.map(function(h){return{b:h.bid,l:h.lead}}),st:START,sq:sq,dn:D,rn:Rn,un:unsold.map(function(p){return players.indexOf(p)}),own:own,ex:players.slice(BASEN).map(function(p){return{n:p.name,r:p.role,b:p.base,o:!!p.os}}),last:last}).catch(function(){}).then(function(){pb=0;if(pd){pd=0;flush()}})}
function rank(sd){var a=sd|0;players.forEach(function(p){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;p.rk=((t^t>>>14)>>>0)/4294967296})}
function apply(o){START=o.st.slice();seed=o.seed;players.length=BASEN;(o.ex||[]).forEach(function(e){var p={name:e.n,role:e.r,base:e.b,os:e.o,team:'',rk:0};p.set=setOf(p.os,p.role);players.push(p)});rank(seed);
 var D={},Rn={};(o.dn||[]).forEach(function(x){D[x]=1});(o.rn||[]).forEach(function(x){Rn[x]=1});players.forEach(function(p,x){p.done=!!D[x];p.ret=!!Rn[x]});
 teams=mk();teams.forEach(function(t,k){t.squad=((o.sq||{})[k]||[]).map(function(e){return Object.assign({},e)});t.purse=START[k]-t.squad.reduce(function(s,e){return s+e.p},0)});
 unsold=(o.un||[]).map(function(x){return players[x]});cs=o.cs;bid=o.bid;lead=o.lead;hist=(o.hist||[]).map(function(h){return{bid:h.b,lead:h.l}});last=o.last||'';own=Object.assign({},o.own);V=o.v;
 var ids=Object.keys(own).map(function(k){return own[k]});if(user&&ids.length)user.profiles(ids).then(function(ps){ids.forEach(function(i){NM[i]=(ps[i]&&ps[i].name)||'A friend'});render()}).catch(function(){})}
function req(o){o.v=V;o.n=Date.now();db.doc('rooms/'+R+'/req/'+uid).set(o).catch(function(){})}
function claim(k){req({t:'claim',k:k})}
function free(k){req({t:'free',k:k})}
function release(k){delete own[k];commit()}
function leave(){if(R)LAST=R;US.forEach(function(u){u()});US=[];role=null;R='';try{localStorage.removeItem('iplroom')}catch(e){}render()}
function solo(){role='host';R='';tab='a';render()}
function join(c){return db.doc('rooms/'+c).get().then(function(s){if(!s.exists)throw 0;var o=s.data();R=c;role=o.host===uid?'host':'member';tab='a';V=0;apply(o);try{localStorage.setItem('iplroom',c)}catch(e){}watch();render()})}
function joinRoom(){var c=document.getElementById('jc').value.trim().toUpperCase(),e=document.getElementById('je');if(!c){e.textContent='Enter the room code.';return}join(c).catch(function(){e.textContent='No auction found with that code.'})}
function hostRoom(){var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',c='';for(var n=0;n<5;n++)c+=A.charAt(Math.floor(Math.random()*A.length));
 db.doc('rooms/'+c).get().then(function(s){if(s.exists)return hostRoom();R=c;role='host';tab='a';V=0;own={};seed=Math.floor(Math.random()*1e9);rank(seed);fresh();try{localStorage.setItem('iplroom',c)}catch(e){}commit();watch()})}
function watch(){US.forEach(function(u){u()});US=[];US.push(db.doc('rooms/'+R).onSnapshot(function(s){if(s.exists&&s.data().v>V){apply(s.data());render()}}));
 if(role==='host')US.push(db.collection('rooms/'+R+'/req').onSnapshot(function(q){q.docChanges().forEach(function(c){if(c.type!=='removed')handle(c.doc.id,c.doc.data())})}))}
function handle(u,r){if(role!=='host'||r.v!==V)return;var k=r.k,t=teams[k],p=players[r.x];if(!t)return;
 if(r.t==='claim'){if(own[k]||myTeamOf(u)>=0)return;own[k]=u;commit()}
 else if(r.t==='free'){if(own[k]===u){delete own[k];commit()}}
 else if(own[k]!==u)return;
 else if(r.t==='bid'){if(cur()&&k!==lead&&can(t,k))bidFor(k)}
 else if(r.t==='retain'){if(p&&p.team===t.c&&!roff(t,p)){var o=rt;rt=k;retain(r.x);rt=o}}}
function landing(){var d=db?'':' disabled';return(LAST&&db?'<div class="card" style="margin-bottom:12px"><b>Room '+LAST+'</b><p class="muted">You left this room. You can go back in.</p><div class="row"><button class="btn pri" onclick="rejoin()">Back to room</button></div></div>':'')+'<div class="card"><b>Host an auction</b><p class="muted">Get a room code and share it with up to 10 friends. Each friend picks a team and bids from their own phone.</p><div class="row"><button class="btn pri" onclick="hostRoom()"'+d+'>Host a room</button></div></div><div class="card" style="margin-top:12px"><b>Join with a code</b><label for="jc">Room code</label><input id="jc" maxlength="5" autocapitalize="characters" autocomplete="off"><p id="je" class="muted" role="alert"></p><div class="row"><button class="btn pri" onclick="joinRoom()"'+d+'>Join room</button></div></div><div class="card" style="margin-top:12px"><b>Play solo</b><p class="muted">Run the whole auction on this device. No room needed.</p><div class="row"><button class="btn" onclick="solo()">Play solo</button></div></div>'+(db?'':'<p class="muted">Rooms only work when the app runs inside Claude. Solo mode works everywhere, including GitHub Pages.</p>')}
function room(){var h='<div class="card">';
 if(!R)return h+'<b>Solo mode</b><p class="muted">Everything runs on this device.</p><div class="row"><button class="btn pri" onclick="leave()">Host or join a room</button></div></div>';
 h+='<b>Room code: '+R+'</b><p class="muted">'+(role==='host'?'Share this code and the page link with your friends. Each friend picks a team here and bids from their own phone. You control Sold, Unsold and the sets.':'Pick the team you want. The host runs the auction and decides when a player is sold.')+'</p>';
 teams.forEach(function(t,k){var o=own[k],b='',bs='style="flex:none;min-height:40px;padding:8px 14px"';
  if(role==='member'&&!o&&myTeam()<0)b='<button class="btn" '+bs+' onclick="claim('+k+')">Pick</button>';
  else if(role==='member'&&o===uid)b='<button class="btn" '+bs+' onclick="free('+k+')">Leave team</button>';
  else if(role==='host'&&o)b='<button class="btn" '+bs+' onclick="release('+k+')">Release</button>';
  h+='<div class="prow"><i style="background:'+t.bg+'"></i><div style="flex:1"><b>'+esc(t.n)+'</b><br><span class="muted">'+(o?(o===uid?'You':esc(NM[o]||'A friend')):'Unclaimed')+'</span></div>'+b+'</div>'});
 return h+'<div class="row"><button class="btn" onclick="leave()">Leave room</button></div></div>'}
function adder(){
 return '<div class="card"><label for="pn">Player name</label><input id="pn" type="text" autocomplete="off"><label for="pr">Role</label><select id="pr"><option value="B">Batter</option><option value="W">Wicketkeeper</option><option value="A">All-rounder</option><option value="P">Bowler</option></select><label for="pc">Player type</label><select id="pc"><option value="0">Indian</option><option value="1">Overseas</option></select><label for="pb">Base price</label><select id="pb"><option value="30">₹30 L</option><option value="50">₹50 L</option><option value="75">₹75 L</option><option value="100">₹1 Cr</option><option value="150">₹1.5 Cr</option><option value="200" selected>₹2 Cr</option></select><p id="pe" class="muted" role="alert"></p><div class="row"><button class="btn pri" onclick="addPlayer()">Add to auction</button></div></div>'}
function render(){document.getElementById('ex').hidden=!role;if(!role){document.getElementById('tabs').innerHTML='';document.getElementById('prog').textContent='';document.getElementById('view').innerHTML=landing();return}render0()}
function render0(){
 document.getElementById('prog').textContent=(cur()?'Set '+cs+' of 7: '+SETS[cs-1]+'. '+left(cs).length+' left in this set.':'All lots done.')+(R?' Room '+R+(role==='host'?', you are the host.':'.'):'');
 document.getElementById('tabs').innerHTML=tabs().map(function(x){return'<button class="tab" role="tab" aria-selected="'+(tab===x[0])+'" onclick="tab=\''+x[0]+'\';render()">'+x[1]+'</button>'}).join('');
 document.getElementById('view').innerHTML=tab==='a'?chips()+auction():tab==='r'?retention():tab==='s'?squads():tab==='o'?room():tab==='p'?purses():adder()}
render();
(async function(){try{var c=window.claude;if(c){var u=await c.use('user');if(u){uid=await u.id();user=u}if(uid)db=await c.use('db')}}catch(e){db=null}
 var sc;try{sc=localStorage.getItem('iplroom')}catch(e){}
 if(db&&sc){try{await join(sc)}catch(e){}}
 render()})();
