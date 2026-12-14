(function(){
if(document.getElementById('ctToolbar'))document.getElementById('ctToolbar').remove();
if(document.getElementById('ctToolbarIcon'))document.getElementById('ctToolbarIcon').remove();
['ctNotesBanner','ctNonGdsBadge','ctCopyPopup','ctViewPopup','ctActionsPopup','ctTicketPanel','ctShortcutsPopup','ctSabreToast','ctStickyToast'].forEach(function(id){
var el=document.getElementById(id);if(el)el.remove();
});

// ── Refund page ───────────────────────────────────────────────────────────────
if(window.location.href.includes('auoasisservices.au.fcl.internal/OasisWeb/RefundApplication/Create')){
var pasteButton=document.createElement('div');
pasteButton.id='sabrePasteButton';
pasteButton.innerHTML='<button id="pasteFromSabreBtn">📋 PASTE FROM SABRE</button>';
pasteButton.style.cssText='position:fixed;top:20px;right:20px;z-index:999999;';
document.body.appendChild(pasteButton);
var btnStyle=document.createElement('style');
btnStyle.textContent='#pasteFromSabreBtn{background:linear-gradient(135deg,#ff2e5f 0%,#ff6b9d 100%);color:white;border:none;padding:15px 25px;font-size:14px;font-weight:bold;border-radius:8px;cursor:pointer;box-shadow:0 4px 20px rgba(0,0,0,0.3);font-family:Aptos,Arial,sans-serif;transition:transform 0.2s ease;}#pasteFromSabreBtn:hover{transform:scale(1.05);}';
document.head.appendChild(btnStyle);
document.getElementById('pasteFromSabreBtn').addEventListener('click',async function(){
try{
const clipboardText=await navigator.clipboard.readText();
if(clipboardText.startsWith('##SABRE_REFUND##')){
const lines=clipboardText.split('\n');let data={};
lines.forEach(function(line){
if(line.includes('TICKET:'))data.ticketNo=line.split('TICKET:')[1].trim();
if(line.includes('NAME:'))data.paxName=line.split('NAME:')[1].trim();
if(line.includes('PNR:'))data.pnr=line.split('PNR:')[1].trim();
});
const pnrField=document.querySelector('input[id*="RefundApplication_PNRNo"]');
if(pnrField&&data.pnr)pnrField.value=data.pnr;
const nameField=document.querySelector('input[id*="PaxName"]');
if(nameField&&data.paxName)nameField.value=data.paxName;
const ticketField=document.querySelector('input[id*="TicketNo"]:not([id*="Duplicate"])');
if(ticketField&&data.ticketNo)ticketField.value=data.ticketNo;
const gdsDropdown=document.querySelector('select#RefundApplication_GDS');
if(gdsDropdown){gdsDropdown.value='Sabre';gdsDropdown.dispatchEvent(new Event('change',{bubbles:true}));}
const tmsCheckbox=document.querySelector('input#ConsultantDetails_TmsClient[type="checkbox"]');
if(tmsCheckbox){tmsCheckbox.checked=true;tmsCheckbox.dispatchEvent(new Event('change',{bubbles:true}));}
// Auto-select airline from designator (first 3 digits of ticket)
if(data.ticketNo){
var rawTkt=data.ticketNo.replace(/[^0-9]/g,'');
var desig=rawTkt.slice(0,3);
// Map: designator (zero-padded to 3 digits) -> option value
var desigMap={
'001':'AA','012':'NW','014':'AC','016':'UA','018':'HO','019':'9R',
'021':'V3','025':'RU','027':'AS','028':'VY','031':'PW','035':'4C',
'037':'US','038':'TQ','040':'LK','041':'JQ','042':'RG','044':'AR',
'045':'LA','047':'TP','048':'CY','050':'OA','053':'EI','054':'2D',
'055':'AZ','057':'AF','058':'IC','061':'HM','063':'SB','064':'OK',
'065':'SV','066':'8Q','068':'TM','071':'ET','072':'GF','074':'KL',
'075':'IB','076':'ME','077':'MS','078':'K2','079':'PR','080':'LO',
'081':'QF','082':'SN','083':'SA','086':'NZ','090':'IT','096':'IR',
'098':'AI','100':'EN','101':'EN','102':'2L','103':'D2','104':'EW',
'105':'AY','106':'BW','108':'FI','109':'UR','111':'UP','113':'QN',
'114':'LY','115':'JU','117':'SK','118':'DT','120':'JS','123':'ON',
'124':'AH','125':'BA','126':'GA','127':'G3','128':'UO','129':'MP',
'131':'JL','132':'MX','133':'LR','134':'AV','135':'VT','136':'CU',
'138':'ZN','139':'AM','140':'LI','141':'FZ','142':'KF','145':'UC',
'146':'XK','147':'AT','148':'LN','149':'LG','150':'UG','152':'VH',
'155':'ES','157':'QR','159':'LE','160':'CX','161':'MN','162':'OL',
'163':'A5','165':'JP','166':'FP','167':'QM','168':'UM','169':'HR',
'170':'GE','173':'HA','176':'EK','178':'OR','180':'KE','182':'MA',
'184':'4B','185':'GN','186':'SW','188':'K6','190':'TY','191':'IG',
'192':'PY','193':'IE','195':'FV','197':'TC','199':'TU','200':'SD',
'201':'JM','202':'TA','203':'5J','205':'NH','211':'2P','214':'PK',
'217':'TG','218':'NF','219':'YN','220':'LH','225':'5Z','226':'2J',
'228':'UK','229':'KU','230':'CM','231':'NG','232':'MH','235':'TK',
'238':'IZ','239':'MK','244':'TN','245':'7F','246':'ST','247':'O6',
'248':'6I','250':'HY','255':'FG','257':'OS','258':'MD','260':'FJ',
'261':'I5','262':'U6','263':'VE','264':'JH','266':'LT','269':'EQ',
'275':'GP','276':'TF','277':'XF','279':'B6','281':'RO','283':'HB',
'285':'RA','286':'4N','289':'OM','291':'R2','293':'DQ','294':'T7',
'295':'WM','297':'CI','298':'UT','299':'DR','302':'OO','303':'ZW',
'304':'C2','306':'9K','308':'V0','310':'SL','312':'6E','314':'K7',
'316':'5N','321':'9J','323':'QQ','324':'SC','325':'NP','328':'DY',
'330':'RF','331':'S4','334':'FN','337':'SY','339':'KS','342':'YQ',
'343':'VP','347':'WP','348':'KV','353':'NU','361':'QT','362':'7R',
'363':'RP','365':'W2','367':'IN','372':'L4','375':'3K','376':'BB',
'378':'KX','379':'ZG','384':'RQ','386':'B5','390':'A3','391':'2M',
'394':'AW','399':'QB','400':'4O','402':'J0','403':'PO','405':'FR',
'409':'YM','411':'5U','412':'VI','415':'MW','420':'GI','421':'S7',
'422':'F9','425':'DP','427':'TX','429':'TT','430':'9E','432':'NM',
'433':'P6','436':'KJ','437':'RM','439':'ZI','441':'FC','443':'P0',
'448':'VL','449':'3M','450':'9B','451':'PD','453':'YX','455':'NA',
'457':'Z2','459':'WB','461':'7W','462':'XL','464':'Z8','465':'KC',
'466':'3H','467':'T3','470':'K9','471':'VC','473':'SE','474':'NT',
'478':'OW','479':'ZH','481':'QX','483':'HF','486':'J9','487':'NK',
'492':'XW','495':'L6','496':'SM','501':'V2','502':'7J','503':'CD',
'504':'9X','510':'JF','512':'RJ','513':'IW','515':'SF','518':'5T',
'521':'ZQ','522':'LF','525':'B7','526':'WN','529':'3W','533':'YV',
'537':'W5','540':'TO','541':'Z4','542':'T5','544':'LP','546':'8U',
'547':'2K','550':'BL','555':'SU','557':'ZC','558':'5O','559':'K8',
'564':'XQ','566':'PS','568':'LW','570':'HT','572':'9U','577':'AD',
'581':'GM','583':'HQ','584':'X4','586':'RW','590':'W6','593':'XY',
'595':'HH','597':'SI','598':'HZ','599':'8M','601':'J7','602':'P9',
'603':'UL','604':'UY','605':'H2','606':'A9','607':'EY','608':'XR',
'609':'H8','610':'2A','613':'JB','615':'QY','616':'6A','618':'SQ',
'621':'MZ','622':'MO','623':'FB','624':'PC','626':'CG','627':'QV',
'628':'B2','629':'MI','631':'GL','632':'JV','633':'GQ','634':'9M',
'635':'IY','636':'BP','637':'B8','638':'PJ','639':'LV','642':'5D',
'643':'KM','649':'TS','653':'JY','656':'PX','657':'BT','663':'PE',
'664':'YC','665':'UB','666':'FU','667':'PE','668':'TR','669':'MJ',
'670':'GD','672':'BI','675':'NX','680':'JK','681':'T4','682':'LM',
'683':'CL','685':'NI','689':'WX','690':'LJ','692':'PZ','693':'4Y',
'694':'YW','695':'BR','696':'VR','701':'WF','702':'VB','705':'S2',
'706':'KQ','707':'ZJ','708':'JO','709':'6L','712':'V7','717':'R7',
'722':'TW','723':'QA','724':'LX','725':'W3','730':'GT','731':'MF',
'736':'GJ','737':'SP','738':'VN','739':'7V','740':'NL','741':'4Q',
'743':'M4','747':'YO','749':'4Z','751':'UW','752':'JZ','753':'LC',
'754':'BY','755':'GZ','758':'R8','759':'IH','760':'UU','761':'QU',
'763':'M5','769':'H9','770':'EO','771':'J2','772':'SX','774':'FM',
'778':'CW','781':'MU','783':'E9','784':'CZ','786':'B3','787':'KB',
'789':'9N','794':'6A','795':'VA','796':'BJ','797':'QS','801':'J8',
'803':'AE','806':'7C','807':'AK','809':'RE','810':'M6','814':'9F',
'815':'EP','816':'OD','818':'6H','819':'MY','820':'RS','823':'NN',
'825':'2W','826':'GS','828':'UF','829':'PG','831':'OU','836':'NS',
'838':'WS','841':'C5','843':'D7','845':'P5','847':'PN','848':'UD',
'849':'R3','850':'3C','851':'HX','853':'QP','856':'9H','859':'8L',
'862':'EV','863':'VZ','864':'ZS','870':'8B','876':'3U','877':'N3',
'878':'OQ','880':'HU','881':'DE','882':'NY','883':'BU','886':'OH',
'887':'SH','893':'DZ','894':'QE','898':'JD','899':'ZL','900':'FD',
'902':'AQ','903':'4D','904':'MV','905':'8P','910':'WY','911':'U7',
'914':'5H','916':'JE','918':'FY','922':'7G','923':'SS','924':'GR',
'926':'QH','927':'WJ','928':'UZ','929':'N6','930':'OB','932':'VS',
'935':'TL','937':'QJ','938':'ID','942':'VW','943':'VU','945':'WK',
'947':'L3','948':'R4','949':'LS','950':'XS','957':'JJ','960':'OV',
'961':'LQ','966':'U9','967':'PB','971':'B4','972':'LU','974':'ZB',
'975':'QZ','978':'VJ','979':'HV','980':'CE','982':'BX','983':'QK',
'984':'VX','988':'OZ','990':'JT','991':'D3','993':'BH','994':'ZE',
'995':'JA','996':'UX','997':'BG','999':'CA'
};
var airlineCode=desigMap[desig];
if(airlineCode){
var airlineDropdown=document.querySelector('select[id*="SelectedAirline"]');
if(airlineDropdown){
// Find option by text content matching airline code
var opts=airlineDropdown.querySelectorAll('option');
for(var i=0;i<opts.length;i++){
if(opts[i].text.trim()===airlineCode){
airlineDropdown.value=opts[i].value;
airlineDropdown.dispatchEvent(new Event('change',{bubbles:true}));
break;
}
}
}
}
}
this.textContent='✓ PASTED!';this.style.background='#28a745';
setTimeout(function(){document.getElementById('sabrePasteButton').remove();},2000);
}else{alert('No refund data found in clipboard. Please click REFUND in Sabre first.');}
}catch(err){alert('Could not read clipboard. Please ensure you clicked REFUND in Sabre first.');}
});
return;
}

// ── Jetstar portal ────────────────────────────────────────────────────────────
if(window.location.href.includes('booking.jetstar.com')){
var jqBtn=document.createElement('div');
jqBtn.id='jqPasteButton';
jqBtn.innerHTML='<button id="pasteToJQBtn">✈️ PASTE TO JETSTAR</button>';
jqBtn.style.cssText='position:fixed;top:20px;right:20px;z-index:999999;';
document.body.appendChild(jqBtn);
var jqBtnStyle=document.createElement('style');
jqBtnStyle.textContent='#pasteToJQBtn{background:linear-gradient(135deg,#ff6600 0%,#ff9944 100%);color:white;border:none;padding:15px 25px;font-size:14px;font-weight:bold;border-radius:8px;cursor:pointer;box-shadow:0 4px 20px rgba(0,0,0,0.3);font-family:Aptos,Arial,sans-serif;transition:transform 0.2s ease;}#pasteToJQBtn:hover{transform:scale(1.05);}';
document.head.appendChild(jqBtnStyle);
document.getElementById('pasteToJQBtn').addEventListener('click',async function(){
try{
var clip=await navigator.clipboard.readText();
if(!clip.startsWith('##JQ_FILL##')){alert('No JQ data found. Click "Copy to JQ Portal" in Sabre first.');return;}
var jqData={};
clip.split('\n').forEach(function(l){
if(l.includes('TITLE:'))jqData.title=l.split('TITLE:')[1].trim();
if(l.includes('FIRST:'))jqData.first=l.split('FIRST:')[1].trim();
if(l.includes('SURNAME:'))jqData.surname=l.split('SURNAME:')[1].trim();
if(l.includes('EMAIL:'))jqData.email=l.split('EMAIL:')[1].trim();
if(l.includes('PHONE:'))jqData.phone=l.split('PHONE:')[1].trim();
});
function setVal(el,val){el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
var titleSel=document.querySelector('select#passenger_title_0');
if(titleSel)setVal(titleSel,jqData.title);
var paxFirst=document.querySelector('input#passenger_Firstname_0');
if(paxFirst)setVal(paxFirst,jqData.first);
var paxLast=document.querySelector('input#passenger_Lastname_0');
if(paxLast)setVal(paxLast,jqData.surname);
var conFirst=document.querySelector('input#js-contact_Name_First');
if(conFirst)setVal(conFirst,jqData.first);
var conLast=document.querySelector('input#js-contact_Name_Last');
if(conLast)setVal(conLast,jqData.surname);
var emailEl=document.querySelector('input#contact_Email_Address');
if(emailEl)setVal(emailEl,jqData.email);
var phoneEl=document.querySelector('input#contact_Phone_Number');
if(phoneEl)setVal(phoneEl,jqData.phone);
document.getElementById('jqPasteButton').querySelector('button').textContent='✓ PASTED!';
document.getElementById('jqPasteButton').querySelector('button').style.background='#28a745';
setTimeout(function(){var b=document.getElementById('jqPasteButton');if(b)b.remove();},2000);
}catch(err){alert('Could not read clipboard: '+err.message);}
});
return;
}


// ── State ─────────────────────────────────────────────────────────────────────
var isCollapsed=false;
var currentTicketView='default';
var ticketsInView=[];
var cameFromTicketList=false;
var cachedPNR='';
var cachedTraveler='';
var cachedTicketContext=null;
var lastKnownPNR='';
var pendingCommandPoll=null;
var openPopup=null;
var notesExpanded=false;

// ── Keyboard shortcuts ────────────────────────────────────────────────────────
// Verified safe: no conflicts with Chrome/Edge/Windows standard shortcuts
var SHORTCUTS=[
['P','Alt','Copy PNR','copyPNR'],
['L','Alt','Copy Lumina ID','copyLuminaId'],
['B','Alt','Copy Booking Info','copyBookingInfo'],
['N','Alt','Copy Name','copyName'],
['M','Alt','Copy Mobile','copyMobile'],
['J','Alt','Copy Email','copyEmail'],
['C','Alt','Copy All Contact','copyAllContact'], // Alt+T = tab cycling in some configs
['K','Alt','Toggle Notes','toggleNotes'],
['S','Alt','View in Serko','viewSerko'],
['Y','Alt','View in YourCT','masquerade'],
['A','Alt','View in Agentport (Profile)','viewAgentportProfile'],
['G','Alt','View in Agentport (Company)','viewAgentportCompany'],
['U','Alt','Copy Email Subject','copyEmailSubject'],
['R','Alt','Email Traveller','emailTraveller'],
['I','Alt','Update TTL','updateTTL'],       // Alt+I safe — no Chrome/Edge conflict
['Q','Alt','Queue to Serko','queueSerko'],
['X','Alt','Missed TTL (Mixed + TTL)','missedTTL'],
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function todayDDMON(){
var d=new Date();
var months=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
return String(d.getDate()).padStart(2,'0')+months[d.getMonth()];
}

function flashCopied(el){
if(!el)return;
var orig=el.innerHTML;
var origBg=el.style.background||'';var origColor=el.style.color||'';
el.innerHTML='✓ Copied';el.style.background='#28a745';el.style.color='white';
setTimeout(function(){el.innerHTML=orig;el.style.background=origBg;el.style.color=origColor;},900);
}

function showToast(msg){
var ex=document.getElementById('ctSabreToast');if(ex)ex.remove();
var t=document.createElement('div');t.id='ctSabreToast';t.textContent=msg;
t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#28a745;color:white;'
+'font-family:Aptos,Arial,sans-serif;font-size:12px;font-weight:600;'
+'padding:8px 16px;border-radius:6px;box-shadow:0 3px 12px rgba(0,0,0,0.25);'
+'z-index:1000002;opacity:1;transition:opacity 0.4s ease;pointer-events:none;';
document.body.appendChild(t);
setTimeout(function(){t.style.opacity='0';setTimeout(function(){t.remove();},420);},1400);
}

// Sticky toast: stays until Close is clicked
function showStickyToast(title,msg){
var ex=document.getElementById('ctStickyToast');if(ex)ex.remove();
var t=document.createElement('div');t.id='ctStickyToast';
t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000006;width:320px;'
+'background:white;border:1.5px solid #e3eaeb;border-left:4px solid #ff2e5f;border-radius:10px;'
+'box-shadow:0 8px 28px rgba(0,0,0,0.25);padding:12px 14px;font-family:Aptos,Arial,sans-serif;animation:ctPopIn 0.2s ease-out;';
t.innerHTML='<div style="font-size:11px;font-weight:800;color:#ff2e5f;margin-bottom:6px;">'+title+'</div>'
+'<div style="font-size:11px;color:#333;line-height:1.5;margin-bottom:10px;">'+msg+'</div>'
+'<div style="text-align:right;"><button style="background:#ff2e5f;color:white;border:none;border-radius:5px;'
+'padding:6px 14px;font-size:11px;font-weight:700;cursor:pointer;font-family:Aptos,Arial,sans-serif;">Close</button></div>';
document.body.appendChild(t);
t.querySelector('button').addEventListener('click',function(e){e.stopPropagation();t.remove();});
}

function closeAllPopups(){
['ctCopyPopup','ctViewPopup','ctActionsPopup','ctTicketPanel','ctShortcutsPopup'].forEach(function(id){
var el=document.getElementById(id);
if(el){el.style.opacity='0';el.style.transform='translateY(6px)';setTimeout(function(){el.remove();},150);}
});
openPopup=null;
}

// ── Approval helpers ──────────────────────────────────────────────────────────
function approvalBorderColor(approved){
if(approved==='rejected')return '#ff3333';
if(approved==='cancellation')return '#ff9800';
if(approved===true)return '#28a745';
if(approved===false&&currentBookingInfo&&currentBookingInfo.booker)return '#f59e0b';
return '#00434e';
}

function approvalChipHTML(approved){
if(approved==='rejected')return '<span class="ct-chip ct-chip-rejected">🚫 REJECTED</span>';
if(approved==='cancellation')return '<span class="ct-chip ct-chip-cancellation">⚠️ PENDING CXLD</span>';
if(approved===true)return '<span class="ct-chip ct-chip-approved">✓ APPROVED</span>';
if(approved===false&&currentBookingInfo&&currentBookingInfo.booker)return '<span class="ct-chip ct-chip-pending">⏳ PENDING</span>';
return '';
}

// ── Smart post-command polling ────────────────────────────────────────────────
function waitForView(expectedView,callback){
if(pendingCommandPoll)clearInterval(pendingCommandPoll);
var attempts=0;
pendingCommandPoll=setInterval(function(){
attempts++;
var info=extractBookingInfo();
var detected=info.hasEticket?'eticket':(info.tickets.length>0?'list':'default');
if(detected===expectedView||attempts>=20){
clearInterval(pendingCommandPoll);pendingCommandPoll=null;
if(info.pnr&&info.pnr.length===6)cachedPNR=info.pnr;
if(info.traveller&&info.traveller.trim()!=='')cachedTraveler=info.traveller;
currentBookingInfo=info;currentTicketView=detected;
updateAll();
if(detected==='eticket'||detected==='list'){
setTimeout(function(){
var btn=document.getElementById('ctBtnTicket');
if(btn)showPopup('ctTicketPanel',buildTicketPanelHTML(currentBookingInfo),btn);
},80);
}
if(typeof callback==='function')callback();
}
},200);
}

function executeSabreCommand(command,expectedView,callback){
var cmdInput=document.querySelector('input.command-line-input[name="cmdln"]');
var sendButton=document.querySelector('button.send-button');
if(!cmdInput||!sendButton){alert('Could not find command input or send button');return;}
cmdInput.value=command;cmdInput.focus();
cmdInput.dispatchEvent(new Event('input',{bubbles:true}));
setTimeout(function(){
sendButton.click();
if(expectedView&&!window.__ctFlowSeen)waitForView(expectedView,callback);
else if(typeof callback==='function')setTimeout(callback,800);
},100);
}

// Sends two commands sequentially: first changes method to M, then updates TTL
function executeMissedTTL(){
closeAllPopups();
// Step 1: update method to Mixed (M)
var methodLine=currentBookingInfo.methodLine;
if(!methodLine){showToast('⚠️ No method line found');return;}
executeSabreCommand('5'+methodLine+'¤L¥METHOD-M',null,function(){
// Step 2: update TTL to today
setTimeout(function(){
executeSabreCommand('7TAW'+todayDDMON()+'/',null,function(){
// Prompt agent to save and re-download
setTimeout(function(){
showSavePNRMessage('💾 Save PNR then re-download to Lumina (LDD)');
},400);
});
},600);
});
}

// ── Extraction ────────────────────────────────────────────────────────────────
function extractClassicTickets(bodyText){
var tickets=[];
if(!bodyText.includes('TKT/TIME LIMIT'))return tickets;
var lines=bodyText.split('\n');var inSection=false;
for(var i=0;i<lines.length;i++){
var line=lines[i].trim();
if(line==='TKT/TIME LIMIT'){inSection=true;continue;}
if(inSection){
var match=line.match(/^.*(TE|TO|ME|MO)\s+(\d{13,17})/);
if(match){
var p=match[1];var tn=match[2];
var type='regular';var isNDC=false;var isEMD=false;
if(p==='TO'){type='ndc';isNDC=true;}
else if(p==='ME'){type='emd';isEMD=true;}
else if(p==='MO'){type='ndc-emd';isNDC=true;isEMD=true;}
tickets.push({type:type,ticketNo:tn,isNDC:isNDC,isEMD:isEMD,source:'classic'});
}
if(line===''||line.match(/^[A-Z]+$/))break;
}
}
return tickets;
}

function isViewingIndividualETicket(t){return t.indexOf('ELECTRONIC TICKET RECORD')>-1;}

function extractFirstPaxRaw(t){
var m=t.match(/1\.1([^\n]+)/);if(!m)return '';
return m[1].replace(/\s+\d+\.\d+.*$/,'').trim();
}

function extractBookingInfo(){
var responseElement=document.querySelector('.dn-response-line:last-of-type .dn-line-group')
||document.querySelector('[class*="responses"]')
||document.querySelector('.dn-line-group');
var bodyText=responseElement?responseElement.innerText:document.body.innerText;
var lineScope=responseElement||document;
var lines=lineScope.querySelectorAll('.dn-line.text-line');
var info={pnr:'',traveller:'',surname:'',firstname:'',company:'',luminaId:'',booker:'',
method:'',methodLine:0,approved:false,notes:[],email:'',phone:'',profileId:'',osiChips:[],
hasEticket:false,ticketInfo:{ticketNo:'',paxName:'',pnr:''},tickets:[],isGraphicalView:false};

var isGfx=document.querySelector('.pnr-record-locator')!==null;
if(isGfx){
var pnrEl=document.querySelector('.pnr-record-locator');if(pnrEl)info.pnr=pnrEl.textContent.trim();
var travEl=document.querySelector('.pnr-pax');if(travEl)info.traveller=travEl.textContent.trim();
document.querySelectorAll('.pay-ticket-segment-ticketing .docNumber').forEach(function(el){
var t=el.textContent.trim();
if(t&&t.match(/^\d{13,17}$/))info.tickets.push({ticketNo:t,type:'regular',isNDC:false,isEMD:false,source:'graphical'});
});
var ndcSec=document.querySelector('#ticketing-list');
if(ndcSec)ndcSec.querySelectorAll('.number-col .itinerary-segment-value').forEach(function(el){
var t=el.textContent.trim();
if(t&&t.match(/^\d{13,17}$/))info.tickets.push({ticketNo:t,type:'ndc',isNDC:true,isEMD:false,source:'graphical'});
});
info.isGraphicalView=true;ticketsInView=info.tickets;
return info;
}

var viewingET=isViewingIndividualETicket(bodyText);
var classicT=extractClassicTickets(bodyText);
if(viewingET){info.hasEticket=true;}
else if(classicT.length>0){info.tickets=classicT;ticketsInView=classicT;}

var paxIdx=-1;
for(var i=0;i<lines.length;i++){if(lines[i].innerText.trim().startsWith('1.1')){paxIdx=i;break;}}
if(paxIdx>0){
for(var j=0;j<paxIdx;j++){
var tv=lines[j].innerText.trim();
if(tv.length===6&&/^[A-Z]{6}$/i.test(tv)){info.pnr=tv;break;}
}
}

var rawPax=extractFirstPaxRaw(bodyText);
info.traveller=rawPax;
if(rawPax){var np=rawPax.split('/');if(np.length>=2){info.surname=np[0].trim();info.firstname=np[1].trim();}}
var cm=bodyText.match(/L¥COMPANY ID-([^\s\n]+)/);if(cm)info.company=cm[1].trim();
var lm=bodyText.match(/L¥LUMINA ID-(\d+)/);if(lm)info.luminaId=lm[1].trim();
var pgm=bodyText.match(/L¥PROFILEGATE-(\d+)/);if(pgm)info.profileId=pgm[1].replace(/\/.*$/,'').trim();
var bm=bodyText.match(/L¥BKG MADE-([^\/\n]+)/);if(bm)info.booker=bm[1].trim();
var mm=bodyText.match(/(?:^|\n)\s*(\d+)\.L¥METHOD-([WMET])/m);if(mm){info.methodLine=parseInt(mm[1]);info.method=mm[2];}
if(/\d+\.OSI QF QCID/.test(bodyText))info.osiChips.push({label:'QF DEAL',color:'#E24B4A',deal:true,cmd:'N*'});
if(/\d+\.X\/-VA-PRI-/.test(bodyText))info.osiChips.push({label:'VA DEAL',color:'#7F77DD',deal:true,cmd:'N*'});
if(/PLS BK NON GDS HTL/.test(bodyText))info.nonGdsHotel=true;else info.nonGdsHotel=false;

if(bodyText.indexOf('B¥BOOKING REJECTED')>-1)info.approved='rejected';
else if(bodyText.indexOf('A¥BOOKING STATUS CHANGED TO PENDING CANCELLATION')>-1)info.approved='cancellation';
else if(bodyText.indexOf('B¥BOOKING AUTHORISED')>-1)info.approved=true;
else info.approved=false;

var noteMatches=bodyText.matchAll(/\d+\.H-N-([^\n]+)/g);
  var noteLines=[];
for(var nm of noteMatches){
var nt=nm[1].trim();
if(!/NDC AIRLINE CANCELLED FLIGHTS/i.test(nt)&&!/SPRQ SPECIAL REQUEST ADDED/i.test(nt))noteLines.push(nt);
}
if(noteLines.length>0)info.notes=[noteLines.join(' ')];

var em=bodyText.match(/E¥PAX-([^\n]+)/);if(em)info.email=em[1].replace(/\.\./g,'_').replace(/¤/g,'@').trim();
var pm=bodyText.match(/P¥PAX-([^\n]+)/);if(pm)info.phone=pm[1].trim();

if(info.hasEticket){
var tktM=bodyText.match(/TKT:(\d{13,17}(?:\/\d{1,3})?)/);
if(tktM){var tn=tktM[1];if(tn.includes('/')){var tp=tn.split('/');tn=conjFormat(tp[0],tp[1]);}info.ticketInfo.ticketNo=tn;}
var nM=bodyText.match(/NAME:([^\n]+?)(?:\s{3,}|\n)/);if(nM)info.ticketInfo.paxName=nM[1].trim();
var pM=bodyText.match(/PNR:([A-Z0-9]{6})/);if(pM)info.ticketInfo.pnr=pM[1];
}
return info;
}

// ── Conjunction ticket format: 0812345678123/24 -> 0812345678123-124 ────────
function conjFormat(base,suffix){
base=String(base||'').replace(/\D/g,'');suffix=String(suffix||'').replace(/\D/g,'');
if(!base||!suffix)return base;
var p=Math.pow(10,suffix.length),b=Number(base.slice(-6)),end=b-(b%p)+Number(suffix);
if(end<=b)end+=p;
return base+'-'+String(end).padStart(6,'0').slice(-3);
}

// ── Structured booking data (read-only listener on Sabre's own responses) ────
// Booking comes from NGV://FULLTIR (TravelItineraryRead). View (ticket list /
// e-ticket / exit) comes from the command text. Never sends requests itself.
function ctEmptyInfo(){
return {pnr:'',traveller:'',surname:'',firstname:'',company:'',luminaId:'',luminaLine:0,booker:'',
method:'',methodLine:0,ccValue:'',ccLine:0,serkoQuote:'',u62:'',u64:'',approved:false,notes:[],email:'',phone:'',
profileId:'',osiChips:[],nonGdsHotel:false,hasEticket:false,ticketInfo:{ticketNo:'',paxName:'',pnr:''},
tickets:[],isGraphicalView:false,isData:false};
}
function ctArr(v){return v==null?[]:(Array.isArray(v)?v:[v]);}
function ctTxt(v){if(v==null)return '';if(Array.isArray(v))return v.map(ctTxt).join(' ');if(typeof v==='object')return String(v.value==null?'':v.value);return String(v);}
function ctTicketType(code){
code=String(code||'').toUpperCase();
if(code==='TO')return {type:'ndc',isNDC:true,isEMD:false};
if(code==='ME')return {type:'emd',isNDC:false,isEMD:true};
if(code==='MO')return {type:'ndc-emd',isNDC:true,isEMD:true};
return {type:'regular',isNDC:false,isEMD:false};
}
function ctParseTicket(raw,docCode,docNumber,display,pax,rph){
raw=ctTxt(raw);
var srcs=[raw,ctTxt(display),ctTxt(docNumber)],nm=null;
srcs.some(function(x){var m=x.match(/(\d{13})[\/-](\d{1,3})(?!\d)/);if(m){nm=m;return true;}return false;});
if(!nm)srcs.some(function(x){var m=x.match(/(\d{13})/);if(m){nm=[m[0],m[1]];return true;}return false;});
if(!nm)return null;
var pre=raw.match(/^\s*(TE|TO|ME|MO)\b/);
var code=/^(TE|TO|ME|MO)$/.test(String(docCode||''))?docCode:(pre?pre[1]:'TE');
var t=ctTicketType(code);
t.baseNo=nm[1];t.ticketNo=nm[2]?conjFormat(nm[1],nm[2]):nm[1];
t.paxName=ctTxt(pax).trim();t.rph=parseInt(ctTxt(rph),10)||0;t.source='data';
return t;
}
function ctBuildFromTir(cf){
var tirRS=null,parsed=null;
ctArr(cf['d.Data']).forEach(function(d){
var sm=d&&d['d.Structure']&&d['d.Structure']['o.ExtensionPoint_Summary'];if(!sm)return;
if(!tirRS&&sm['tir.TravelItineraryReadRS'])tirRS=ctArr(sm['tir.TravelItineraryReadRS'])[0];
if(!parsed&&sm['d.TravelItineraryReadParsedRS'])parsed=ctArr(sm['d.TravelItineraryReadParsedRS'])[0];
});
var ti=tirRS&&tirRS['tir.TravelItinerary'];if(!ti)return null;
var info=ctEmptyInfo();info.isData=true;
info.pnr=ctTxt((ti['tir.ItineraryRef']||{})['@ID']).trim();
var cust=ti['tir.CustomerInfo']||{};
var pax=ctArr(cust['tir.PersonName'])[0];
var peEmail='';
if(pax){
info.surname=ctTxt(pax['tir.Surname']).trim();info.firstname=ctTxt(pax['tir.GivenName']).trim();
info.traveller=info.surname+(info.firstname?'/'+info.firstname:'');
var pe=ctArr(pax['tir.Email'])[0];if(pe)peEmail=ctTxt(pe).trim();
}
var rmks=ctArr((ti['tir.RemarkInfo']||{})['tir.Remark']).map(function(r){
return {line:parseInt(ctTxt(r['@RPH']),10)||0,type:ctTxt(r['@Type']),code:ctTxt(r['@Code']),text:ctTxt(r['tir.Text']).trim()};
});
function rf(code,re){for(var i=0;i<rmks.length;i++){var r=rmks[i];if(r.code===code){var m=r.text.match(re);if(m)return {m:m,line:r.line};}}return null;}
var x;
if((x=rf('L',/^COMPANY ID-(\S+)/)))info.company=x.m[1];
if((x=rf('L',/^LUMINA ID-(\d+)/))){info.luminaId=x.m[1];info.luminaLine=x.line;}
if((x=rf('L',/^PROFILEGATE-(\d+)/)))info.profileId=x.m[1];
if((x=rf('L',/^BKG MADE-([^\/]+)/)))info.booker=x.m[1].trim();
if((x=rf('L',/^METHOD-([WMET])/))){info.method=x.m[1];info.methodLine=x.line;}
if((x=rf('L',/^CC-(?!NAME|CARD|FOP)(.+)/))){info.ccValue=x.m[1].trim();info.ccLine=x.line;}
if((x=rf('E',/^PAX-(.+)/)))info.email=x.m[1].replace(/\.\./g,'_').replace(/¤/g,'@').trim();
if(!info.email)info.email=peEmail;
if((x=rf('P',/^PAX-(.+)/)))info.phone=x.m[1].trim();
if((x=rf('Q',/^QUOTE NUMBER\s*-\s*(\d+)/)))info.serkoQuote=x.m[1];
if((x=rf('',/^U62-([A-F0-9-]+)/i)))info.u62=x.m[1];
if((x=rf('',/^U64-([A-F0-9-]+)/i)))info.u64=x.m[1];
function has(code,t){return rmks.some(function(r){return r.code===code&&r.text.indexOf(t)>-1;});}
if(has('B','BOOKING REJECTED'))info.approved='rejected';
else if(has('A','BOOKING STATUS CHANGED TO PENDING CANCELLATION'))info.approved='cancellation';
else if(has('B','BOOKING AUTHORISED'))info.approved=true;
var notes=rmks.filter(function(r){return r.type==='Historical'&&/^N-/.test(r.text);})
.map(function(r){return r.text.slice(2).trim();})
.filter(function(t){return t&&!/NDC AIRLINE CANCELLED FLIGHTS/i.test(t)&&!/SPRQ SPECIAL REQUEST ADDED/i.test(t);});
if(notes.length)info.notes=[notes.join(' ')];
var ssrs=ctArr(ti['tir.SpecialServiceInfo']).map(function(sv){var v=sv['tir.Service']||{};return {code:ctTxt(v['@SSR_Code']),text:ctTxt(v['tir.Text'])};});
if(ssrs.some(function(o){return o.code==='OSI'&&/QCID/.test(o.text);}))info.osiChips.push({label:'QF DEAL',color:'#E24B4A',deal:true,cmd:'N*'});
if(rmks.some(function(r){return /^X\/-VA-PRI-/.test(r.text);}))info.osiChips.push({label:'VA DEAL',color:'#7F77DD',deal:true,cmd:'N*'});
info.nonGdsHotel=rmks.concat(ssrs).some(function(o){return /PLS BK NON GDS HTL/.test(o.text);});
var seen={};
function addT(t){if(t&&!seen[t.baseNo]){seen[t.baseNo]=1;info.tickets.push(t);}}
var pInfo=parsed&&parsed['d.TravelItinerary']&&parsed['d.TravelItinerary']['d.ItineraryInfo'];
ctArr(pInfo&&pInfo['d.Ticketing']).forEach(function(t){
addT(ctParseTicket(t['@eTicketNumber'],ctTxt(t['d.DocCode']),t['d.DocNumber'],t['d.DisplayDocNumber'],t['d.PersonName'],t['@RPH']));
});
var tInfo=ti['tir.ItineraryInfo'];
ctArr(tInfo&&tInfo['tir.Ticketing']).forEach(function(t){
addT(ctParseTicket(t['@eTicketNumber'],'',null,null,t['tir.PersonName'],t['@RPH']));
});
// Conjunction via AccountingInfo: Document @Number (10 digits) + @ConjunctedCount (booklets)
ctArr(ti['tir.AccountingInfo']).forEach(function(a){
var dn=ctTxt(((a['tir.DocumentInfo']||{})['tir.Document']||{})['@Number']).replace(/\D/g,'');
var cc=parseInt(ctTxt(((a['tir.TicketingInfo']||{})['tir.Ticketing']||{})['@ConjunctedCount']),10)||0;
if(dn.length<10||cc<2)return;
info.tickets.forEach(function(t){
if(t.ticketNo===t.baseNo&&t.baseNo.slice(-dn.length)===dn){
var end=Number(t.baseNo.slice(-6))+cc-1;t.ticketNo=t.baseNo+'-'+String(end).padStart(6,'0').slice(-3);
}
});
});
return info;
}
function ctFindTicket(no){
var base=String(no||'').replace(/[\/-].*$/,'').replace(/\D/g,'');
return (currentBookingInfo.tickets||[]).filter(function(t){return t.baseNo===base;})[0]||null;
}
// Always (re)render the ticket panel so it reflects the current view; debounced for multi-part responses
function ctOpenTicketPanel(){
clearTimeout(window.__ctPanelT);
window.__ctPanelT=setTimeout(function(){var b=document.getElementById('ctBtnTicket');
if(b)showPopup('ctTicketPanel',buildTicketPanelHTML(currentBookingInfo),b);},120);
}
function ctReset(){
lastKnownPNR='';cachedPNR='';cachedTraveler='';cameFromTicketList=false;cachedTicketContext=null;
notesExpanded=false;currentTicketView='default';ticketsInView=[];currentBookingInfo=ctEmptyInfo();
closeAllPopups();updateAll();
}
function ctApplyBooking(b){
var changed=b.pnr!==lastKnownPNR;
if(changed){
lastKnownPNR=b.pnr;cachedPNR=b.pnr;cachedTraveler=b.traveller;
cameFromTicketList=false;cachedTicketContext=null;notesExpanded=false;currentTicketView='default';
closeAllPopups();
}else{
b.ticketInfo=currentBookingInfo.ticketInfo||b.ticketInfo;b.hasEticket=currentTicketView==='eticket';
}
ticketsInView=b.tickets;currentBookingInfo=b;updateAll();
}
function ctApplyCommand(cmd,screen,parsed){
if(/^(I|IG|IGD|E)$/.test(cmd)){ctReset();return;}
var b=currentBookingInfo,nv='default',tk=null,m;
if(/^\*T$/.test(cmd))nv=(b.tickets&&b.tickets.length)?'list':'default';
else if((m=cmd.match(/^W(?:ETR|EMD)\*T?(\d{13})/))){nv='eticket';tk=ctFindTicket(m[1])||{ticketNo:m[1],baseNo:m[1],paxName:''};}
else if((m=cmd.match(/^W(?:ETR|EMD)\*(\d{1,3})$/))){nv='eticket';tk=(b.tickets||[]).filter(function(t){return t.rph===parseInt(m[1],10);})[0]||null;}
else if(/^W(?:ETR|EMD)\*/.test(cmd))nv='eticket';
// Sabre's parsed result (ndc.TicketingCommandParsingResult) beats our command parsing
if(parsed&&parsed.ticketNo){
nv='eticket';
tk=ctFindTicket(parsed.ticketNo)||{ticketNo:parsed.ticketNo,baseNo:parsed.ticketNo,paxName:''};
if(parsed.ndc&&!tk.isNDC){tk.isNDC=true;tk.type=tk.isEMD?'ndc-emd':'ndc';}
}
if(nv==='eticket'){
var ti={ticketNo:tk?tk.ticketNo:'',paxName:(tk&&tk.paxName)||b.traveller||'',pnr:b.pnr||''};
// Ticket not in this PNR's data (e.g. no PNR open): fall back to the response text, not the DOM
if(screen&&(!ti.ticketNo||!ti.pnr)){
var sT=screen.match(/TKT:(\d{13})(?:\/(\d{1,3}))?/);if(sT&&!ti.ticketNo)ti.ticketNo=sT[2]?conjFormat(sT[1],sT[2]):sT[1];
var sN=screen.match(/NAME:([^\n]+?)(?:\s{3,}|\n)/);if(sN&&!b.traveller)ti.paxName=sN[1].trim();
var sP=screen.match(/PNR:([A-Z0-9]{6})/);if(sP&&!ti.pnr)ti.pnr=sP[1];
}
b.ticketInfo=ti;b.hasEticket=true;
}else{b.hasEticket=false;cameFromTicketList=false;if(openPopup==='ctTicketPanel')closeAllPopups();}
currentTicketView=nv;updateAll();
if(nv==='list'||nv==='eticket')ctOpenTicketPanel();
}
// ── Quote Schedules (built in; reads Sabre's structured availability) ────────
// Source: air.MultiAirAvailabilityRs in the availability command response.
// Every leg carries its own dates/times, cities, operator, aircraft and minutes.
var QS={avail:null,sel:{},view:'avail',min:false,
cart:(window.__ctQsCart=window.__ctQsCart||[]),
cols:(window.__ctQsCols=window.__ctQsCols||{duration:true,aircraft:false,price:false,notes:false,optionLabels:false})};
var QS_MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var QS_DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function qsEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function qsDay(iso){var m=String(iso||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?Date.UTC(+m[1],+m[2]-1,+m[3]):null;}
function qsFmtDate(iso){var t=qsDay(iso);if(t===null)return '';var d=new Date(t);return QS_DOW[d.getUTCDay()]+' '+String(d.getUTCDate()).padStart(2,'0')+' '+QS_MON[d.getUTCMonth()];}
function qsTime(iso){var m=String(iso||'').match(/T(\d{2}):(\d{2})/);return m?m[1]+':'+m[2]:'';}
function qsMins(iso){var t=qsDay(iso),m=String(iso||'').match(/T(\d{2}):(\d{2})/);return (t!==null&&m)?t/60000+(+m[1])*60+(+m[2]):null;}
function qsDur(min){min=Math.round(min||0);if(min<=0)return '';var h=Math.floor(min/60),m=min%60;return h?(h+'h '+String(m).padStart(2,'0')+'m'):(m+'m');}
function qsED(o){return (o&&o.EncodeDecodeElement)||{};}
function qsCity(loc){var e=qsED(loc);return ctTxt(e.City)||ctTxt(e.Code);}
function qsLeg(fs){
var mk=fs.MarketingAirline||{},op=fs.OperatingAirline||null;
var mkC=ctTxt(qsED(mk).Code),opC=op?ctTxt(qsED(op).Code):'';
var shared=opC&&opC!==mkC;
return {airline:mkC,flightNo:ctTxt(mk.FlightNumber)||ctTxt(fs.FlightNumber),
opCode:shared?opC:'',opName:shared?(ctTxt(qsED(op).SimplyDecoded)||opC):'',
fromCode:ctTxt(qsED(fs.OriginLocation).Code),fromCity:qsCity(fs.OriginLocation),
toCode:ctTxt(qsED(fs.DestinationLocation).Code),toCity:qsCity(fs.DestinationLocation),
dep:ctTxt(fs.DepartureDateTime),arr:ctTxt(fs.ArrivalDateTime),
elapsed:parseInt(ctTxt(fs.ElapsedTime),10)||0,
ttt:parseInt(ctTxt(fs.FlightDetails&&fs.FlightDetails.TotalTravelTime),10)||0,
aircraft:ctTxt(qsED(fs.Equipment).SimplyDecoded)||ctTxt(qsED(fs.Equipment).Code),
stops:parseInt(ctTxt(fs.StopQuantity),10)||0,
cancelled:ctTxt(fs.FlightDetails&&fs.FlightDetails.Canceled)==='true'};
}
function qsOption(odo,ctx){
var legs=ctArr(odo&&odo.FlightSegment).map(qsLeg).filter(function(l){return l.dep;});
if(!legs.length)return null;
ctx=ctx||{};
// Duration fallbacks when ElapsedTime is missing:
// 1) single-leg option: FlightDetails.TotalTravelTime
// 2) leg between the requested origin/destination: local times adjusted by Sabre's TimeZoneDifference
legs.forEach(function(l){
if(!l.elapsed&&legs.length===1&&l.ttt)l.elapsed=l.ttt;
if(!l.elapsed&&ctx.tz!==null&&l.fromCode===ctx.from&&l.toCode===ctx.to){var m=qsMins(l.arr)-qsMins(l.dep)-ctx.tz*60;if(m>0)l.elapsed=m;}
});
var total=0,conns=[],d0=qsDay(legs[0].dep),gap=false;
legs.forEach(function(l,i){
if(!l.elapsed)gap=true;
total+=l.elapsed;
if(i>0){var c=qsMins(l.dep)-qsMins(legs[i-1].arr);c=c>0?c:0;conns.push(c);total+=c;}
l.arrDays=Math.round((qsDay(l.arr)-d0)/86400000)||0;
});
// Whole journey between requested points: timezone-adjusted end-to-end is exact
var last=legs[legs.length-1];
if(ctx.tz!==null&&legs[0].fromCode===ctx.from&&last.toCode===ctx.to){var tt=qsMins(last.arr)-qsMins(legs[0].dep)-ctx.tz*60;if(tt>0)total=tt;}
else if(gap)total=0;
return {key:legs.map(function(l){return l.airline+l.flightNo+'@'+l.dep;}).join('|'),
line:ctTxt(odo.RPH),date:legs[0].dep,legs:legs,conns:conns,total:total,price:'',notes:''};
}
function qsStoreAvail(sm){
ctArr(sm['air.MultiAirAvailabilityRs']).forEach(function(m){
ctArr(m&&m.AirAvailabilityRs).forEach(function(r){
var od=(r&&r.OriginDestinationOptions)||{};
var key=ctTxt(qsED(od.RequestedOrigin).Code)+'-'+ctTxt(qsED(od.RequestedDestination).Code)+'-'+ctTxt(od.TargetDepartureDate).slice(0,10);
var tzRaw=ctTxt(od.TimeZoneDifference),tz=/^-?\d+(\.\d+)?$/.test(tzRaw)?parseFloat(tzRaw):null;
var ctx={from:ctTxt(qsED(od.RequestedOrigin).Code),to:ctTxt(qsED(od.RequestedDestination).Code),tz:tz};
var opts=ctArr(od.OriginDestinationOption).map(function(o){return qsOption(o,ctx);}).filter(Boolean);
if(!opts.length)return;
// Same request (e.g. paging down) merges; a new request replaces
if(!QS.avail||QS.avail.key!==key){
QS.avail={key:key,from:qsCity(od.RequestedOrigin),fromCode:ctTxt(qsED(od.RequestedOrigin).Code),
to:qsCity(od.RequestedDestination),toCode:ctTxt(qsED(od.RequestedDestination).Code),
date:ctTxt(od.TargetDepartureDate),options:[]};QS.sel={};
}
var seen={};QS.avail.options.forEach(function(o){seen[o.key]=1;});
opts.forEach(function(o){if(!seen[o.key]){seen[o.key]=1;QS.avail.options.push(o);}});
});
});
if(document.getElementById('ctQsPanel')&&QS.view==='avail')qsRender();
}

function qsLegLine(l){
var day=l.arrDays>0?'<span class="ctqs-chip">+'+l.arrDays+'</span>':'';
return '<span class="ctqs-f">'+qsEsc(l.airline+' '+l.flightNo)+'</span>'
+'<span class="ctqs-t">'+qsTime(l.dep)+' '+qsEsc(l.fromCode)+' &rarr; '+qsTime(l.arr)+' '+qsEsc(l.toCode)+day+'</span>'
+'<span class="ctqs-d">'+qsDur(l.elapsed)+'</span>'
+(l.opCode?'<span class="ctqs-op">op '+qsEsc(l.opCode)+'</span>':'')
+(l.cancelled?'<span class="ctqs-warn">Cancelled</span>':'');
}
function qsOptionRows(o,lead,ctrls){
var h='';
o.legs.forEach(function(l,li){
h+='<div class="ctqs-row'+(li===0?' ctqs-first':'')+'">'+(li===0?lead:'<span class="ctqs-lead"></span>')
+qsLegLine(l)+(li===0&&ctrls?ctrls:'')+'</div>';
if(li<o.legs.length-1)h+='<div class="ctqs-conn"><span class="ctqs-lead"></span>Connect '+qsEsc(l.toCode)+' '+qsDur(o.conns[li])+'</div>';
});
if(o.legs.length>1)h+='<div class="ctqs-conn"><span class="ctqs-lead"></span>Total '+qsDur(o.total)+'</div>';
return h;
}
function qsRenderAvail(){
var a=QS.avail;
if(!a||!a.options.length)return '<div class="ctqs-empty">Run an availability command (e.g. 110JANMELLAX). Results appear here automatically, including when you page down.</div>';
var h='<div class="ctqs-sub">'+qsEsc(a.from)+' ('+qsEsc(a.fromCode)+') &rarr; '+qsEsc(a.to)+' ('+qsEsc(a.toCode)+') &middot; '+qsFmtDate(a.date)+'</div><div class="ctqs-list">';
a.options.forEach(function(o,i){
var inCart=QS.cart.some(function(c){return c.key===o.key;});
var lead='<span class="ctqs-lead"><input type="checkbox" data-qs="sel" data-i="'+i+'"'+(QS.sel[i]?' checked':'')+(inCart?' disabled title="Already in cart"':'')+'/>'
+'<span class="ctqs-n">'+qsEsc(o.line||i+1)+'</span><span class="ctqs-dt">'+qsFmtDate(o.date)+'</span></span>';
h+=qsOptionRows(o,lead,inCart?'<span class="ctqs-incart">In cart</span>':'');
});
return h+'</div>';
}
function qsColToggle(k,label){return '<label class="ctqs-col"><input type="checkbox" data-qs="col" data-k="'+k+'"'+(QS.cols[k]?' checked':'')+'/> '+label+'</label>';}
function qsRenderCart(){
var h='<div class="ctqs-cols">'+qsColToggle('duration','Duration')+qsColToggle('aircraft','Aircraft')+qsColToggle('price','Price')+qsColToggle('notes','Notes')+qsColToggle('optionLabels','Option numbers')
+'<button class="ctqs-btn2" data-qs="clear" style="margin-left:auto">Clear all</button></div><div class="ctqs-list">';
if(!QS.cart.length)return h+'<div class="ctqs-empty">Cart is empty. Tick options on the Availability tab and add them.</div></div>';
QS.cart.forEach(function(o,i){
var lead='<span class="ctqs-lead"><span class="ctqs-n">'+(i+1)+'</span><span class="ctqs-dt">'+qsFmtDate(o.date)+'</span></span>';
var ctrls='<span class="ctqs-ctrls">'+(i>0?'<button class="ctqs-ic" data-qs="up" data-i="'+i+'">&uarr;</button>':'')
+(i<QS.cart.length-1?'<button class="ctqs-ic" data-qs="down" data-i="'+i+'">&darr;</button>':'')
+'<button class="ctqs-del" data-qs="del" data-i="'+i+'">Remove</button></span>';
h+=qsOptionRows(o,lead,ctrls);
if(QS.cols.price||QS.cols.notes){
h+='<div class="ctqs-row"><span class="ctqs-lead"></span>'
+(QS.cols.price?'<input class="ctqs-in" style="width:90px" placeholder="Price" data-qs="price" data-i="'+i+'" value="'+qsEsc(o.price)+'"/>':'')
+(QS.cols.notes?'<input class="ctqs-in" style="flex:1" placeholder="Notes" data-qs="notes" data-i="'+i+'" value="'+qsEsc(o.notes)+'"/>':'')
+'</div>';
}
});
return h+'</div>';
}
function qsRender(){
var P=document.getElementById('ctQsPanel');if(!P)return;
var list=P.querySelector('.ctqs-list'),st=list?list.scrollTop:0;
var selCnt=Object.keys(QS.sel).filter(function(k){return QS.sel[k];}).length;
var nAvail=QS.avail?QS.avail.options.length:0;
P.innerHTML='<div class="ctqs-hdr" data-qs="drag"><b>&#128467; Quote Schedules</b><span>'
+'<span class="ctqs-x" data-qs="min" title="Minimise">&#8722;</span><span class="ctqs-x" data-qs="close" title="Close" style="font-size:18px">&times;</span></span></div>'
+(QS.min?'':'<div class="ctqs-tabs"><div class="ctqs-tab'+(QS.view==='avail'?' on':'')+'" data-qs="tab" data-v="avail">Availability ('+nAvail+')</div>'
+'<div class="ctqs-tab'+(QS.view==='cart'?' on':'')+'" data-qs="tab" data-v="cart">Cart ('+QS.cart.length+')</div></div>'
+(QS.view==='avail'?qsRenderAvail():qsRenderCart())
+'<div class="ctqs-foot"><span class="ctqs-st">'+(QS.view==='avail'?'Tick options, then add to cart.':'Reorder, edit, then copy.')+'</span>'
+(QS.view==='avail'?'<button class="ctqs-btn" data-qs="add">Add selected ('+selCnt+')</button>':'<button class="ctqs-btn" data-qs="copy">Copy ('+QS.cart.length+')</button>')+'</div>');
var nl=P.querySelector('.ctqs-list');if(nl)nl.scrollTop=st;
}
function qsStatus(msg,col){var s=document.querySelector('#ctQsPanel .ctqs-st');if(s){s.textContent=msg;s.style.color=col||'#9ca3af';}}

function qsBuildHTML(){
var c=QS.cols,TD='padding:8px 10px;font-size:11px;line-height:1.6;vertical-align:top;word-wrap:break-word;';
var cols=3+(c.duration?1:0)+(c.aircraft?1:0)+(c.price?1:0)+(c.notes?1:0);
var w=90+90+260+(c.duration?70:0)+(c.aircraft?120:0)+(c.price?80:0)+(c.notes?120:0);
var h='<div style="width:'+w+'px;font-family:Arial,sans-serif">'
+'<p style="font-size:15px;font-weight:bold;color:#00434e;margin:0 0 12px">Flight Schedule Options</p>'
+'<table style="border-collapse:collapse;width:'+w+'px;table-layout:fixed;font-family:Arial,sans-serif;font-size:12px">'
+'<thead><tr style="background:#00434e;color:#fff">'
+'<th style="padding:9px 10px;text-align:left;width:90px">Date</th><th style="padding:9px 10px;text-align:left;width:90px">Flight</th><th style="padding:9px 10px;text-align:left;width:260px">Route</th>'
+(c.duration?'<th style="padding:9px 10px;text-align:left;width:70px">Duration</th>':'')
+(c.aircraft?'<th style="padding:9px 10px;text-align:left;width:120px">Aircraft</th>':'')
+(c.price?'<th style="padding:9px 10px;text-align:left;width:80px">Price</th>':'')
+(c.notes?'<th style="padding:9px 10px;text-align:left;width:120px">Notes</th>':'')
+'</tr></thead><tbody>';
QS.cart.forEach(function(o,i){
var bg=i%2?'#f0f9fa':'#fff',last=o.legs.length-1;
if(c.optionLabels)h+='<tr style="background:'+bg+'"><td colspan="'+cols+'" style="padding:6px 10px 0;font-size:10px;font-weight:bold;color:#00434e;border-top:2px solid #d1d5db">Option '+(i+1)+'</td></tr>';
o.legs.forEach(function(l,li){
var showDate=li===0||qsDay(l.dep)!==qsDay(o.legs[li-1].dep);
var arrNote=l.arrDays>0?' <span style="background:#fef3c7;color:#92400e;font-size:9px;padding:0 3px;border-radius:3px">'+qsFmtDate(l.arr)+'</span>':'';
var op=l.opCode?'<br><span style="color:#9ca3af;font-size:10px;font-weight:400">Operated by '+qsEsc(l.opName)+'</span>':'';
var bb=(li===last&&o.legs.length===1)?'border-bottom:2px solid #d1d5db;':'';
h+='<tr style="background:'+bg+'">'
+'<td style="'+TD+bb+'font-weight:bold">'+(showDate?qsFmtDate(l.dep):'')+'</td>'
+'<td style="'+TD+bb+'color:#00434e;font-weight:700">'+qsEsc(l.airline+' '+l.flightNo)+op+'</td>'
+'<td style="'+TD+bb+'">Dep <b>'+qsEsc(l.fromCity)+' ('+qsEsc(l.fromCode)+')</b> '+qsTime(l.dep)
+'<br>Arr <b>'+qsEsc(l.toCity)+' ('+qsEsc(l.toCode)+')</b> '+qsTime(l.arr)+arrNote+'</td>'
+(c.duration?'<td style="'+TD+bb+'">'+qsDur(l.elapsed)+'</td>':'')
+(c.aircraft?'<td style="'+TD+bb+'">'+qsEsc(l.aircraft)+'</td>':'')
+(c.price?'<td style="'+TD+bb+'color:#ff2e5f;font-weight:700">'+(li===0?qsEsc(o.price):'')+'</td>':'')
+(c.notes?'<td style="'+TD+bb+'">'+(li===0?qsEsc(o.notes):'')+'</td>':'')
+'</tr>';
if(li<last)h+='<tr style="background:'+bg+'"><td></td><td colspan="'+(cols-1)+'" style="padding:2px 10px 6px;font-size:10px;color:#6b7280;font-style:italic">Connection in '+qsEsc(l.toCity)+': '+qsDur(o.conns[li])+'</td></tr>';
});
if(o.legs.length>1)h+='<tr style="background:'+bg+'"><td style="border-bottom:2px solid #d1d5db"></td><td colspan="'+(cols-1)+'" style="padding:2px 10px 8px;font-size:10px;color:#00434e;font-weight:bold;border-bottom:2px solid #d1d5db">Total journey: '+qsDur(o.total)+'</td></tr>';
});
return h+'</tbody></table><p style="font-size:11px;color:#9ca3af;margin:10px 0 0">Subject to availability at time of booking.</p></div>';
}
function qsBuildText(){
var out=['Flight Schedule Options',''];
QS.cart.forEach(function(o,i){
if(QS.cols.optionLabels)out.push('Option '+(i+1));
o.legs.forEach(function(l,li){
out.push(qsFmtDate(l.dep)+'  '+l.airline+' '+l.flightNo+'  '+l.fromCity+' ('+l.fromCode+') '+qsTime(l.dep)+' > '+l.toCity+' ('+l.toCode+') '+qsTime(l.arr)
+(l.arrDays>0?' ('+qsFmtDate(l.arr)+')':'')+(QS.cols.duration?'  '+qsDur(l.elapsed):'')+(l.opCode?'  Operated by '+l.opName:'')
+(QS.cols.aircraft?'  '+l.aircraft:''));
if(li<o.legs.length-1)out.push('   Connection in '+l.toCity+': '+qsDur(o.conns[li]));
});
if(o.legs.length>1)out.push('   Total journey: '+qsDur(o.total));
if(QS.cols.price&&o.price)out.push('   Price: '+o.price);
if(QS.cols.notes&&o.notes)out.push('   Notes: '+o.notes);
out.push('');
});
out.push('Subject to availability at time of booking.');
return out.join('\n');
}

function qsInjectStyle(){
if(document.getElementById('ctQsStyle'))return;
var st=document.createElement('style');st.id='ctQsStyle';
st.textContent='#ctQsPanel{position:fixed;top:16px;right:16px;width:660px;max-height:480px;background:#fff;border:1.5px solid #e3eaeb;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.2);z-index:1000004;font-family:Aptos,Arial,sans-serif;font-size:12px;display:flex;flex-direction:column;overflow:hidden}'
+'.ctqs-hdr{background:#00434e;color:#fff;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;cursor:move;user-select:none;flex-shrink:0}'
+'.ctqs-x{cursor:pointer;margin-left:10px;font-size:14px;opacity:.85}.ctqs-x:hover{opacity:1}'
+'.ctqs-tabs{display:flex;border-bottom:1px solid #e3eaeb;flex-shrink:0}.ctqs-tab{padding:6px 12px;font-size:11px;cursor:pointer;color:#6b7280;border-bottom:2px solid transparent}.ctqs-tab.on{color:#00434e;font-weight:700;border-bottom-color:#ff2e5f}'
+'.ctqs-sub{padding:6px 12px;background:#f2f7f8;color:#00434e;font-weight:700;font-size:11px;border-bottom:1px solid #e3eaeb;flex-shrink:0}'
+'.ctqs-list{overflow-y:auto;flex:1;min-height:0}.ctqs-empty{padding:22px;text-align:center;color:#9ca3af}'
+'.ctqs-row{display:flex;align-items:center;gap:8px;padding:4px 10px;font-family:Consolas,Menlo,monospace;font-size:11px}.ctqs-row:hover{background:#f2f7f8}.ctqs-first{border-top:1px solid #edf2f3}'
+'.ctqs-conn{display:flex;gap:8px;padding:0 10px 3px;font-size:10px;color:#6b7280;font-style:italic}'
+'.ctqs-lead{display:flex;align-items:center;gap:6px;width:120px;flex-shrink:0}.ctqs-n{color:#9ca3af;width:18px}.ctqs-dt{font-weight:700;color:#00434e}'
+'.ctqs-f{font-weight:700;color:#00434e;width:64px;flex-shrink:0}.ctqs-t{width:170px;flex-shrink:0;white-space:nowrap}.ctqs-d{color:#6b7280;width:58px;flex-shrink:0}'
+'.ctqs-op{color:#9ca3af;font-size:10px}.ctqs-warn{color:#cc1a45;font-size:10px;font-style:italic}.ctqs-incart{margin-left:auto;color:#28a745;font-size:10px;font-family:Aptos,Arial,sans-serif}'
+'.ctqs-chip{background:#fef3c7;color:#92400e;font-size:9px;padding:0 3px;border-radius:3px;margin-left:3px}'
+'.ctqs-ctrls{margin-left:auto;display:flex;gap:4px;font-family:Aptos,Arial,sans-serif}.ctqs-ic,.ctqs-del{border:1px solid #e3eaeb;background:#fff;border-radius:4px;cursor:pointer;font-size:10px;padding:1px 6px}.ctqs-del{color:#ff2e5f}'
+'.ctqs-cols{padding:6px 10px;background:#f2f7f8;border-bottom:1px solid #e3eaeb;display:flex;gap:10px;align-items:center;flex-wrap:wrap;flex-shrink:0}.ctqs-col{font-size:11px;color:#6b7280}'
+'.ctqs-in{font-size:11px;padding:3px 6px;border:1px solid #e3eaeb;border-radius:4px;font-family:Aptos,Arial,sans-serif}'
+'.ctqs-foot{padding:6px 10px;background:#fafafa;border-top:1px solid #e3eaeb;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}.ctqs-st{font-size:11px;color:#9ca3af}'
+'.ctqs-btn{background:#ff2e5f;color:#fff;border:none;padding:5px 12px;border-radius:5px;cursor:pointer;font-size:11px;font-weight:700}.ctqs-btn2{background:#f5f5f5;color:#555;border:1px solid #ddd;padding:3px 10px;border-radius:5px;cursor:pointer;font-size:11px}';
document.head.appendChild(st);
}
window.__ctQs=QS; // console: __ctQs.avail.options to inspect
function ctOpenQuoteSchedules(){
var ex=document.getElementById('ctQsPanel');if(ex){ex.remove();return;}
qsInjectStyle();
var P=document.createElement('div');P.id='ctQsPanel';document.body.appendChild(P);
QS.view=(QS.avail&&QS.avail.options.length)||!QS.cart.length?'avail':'cart';qsRender();
P.addEventListener('click',function(e){
var t=e.target.closest('[data-qs]');if(!t)return;var a=t.getAttribute('data-qs'),i=parseInt(t.getAttribute('data-i'),10);
if(a==='close'){P.remove();return;}
if(a==='min'){QS.min=!QS.min;qsRender();return;}
if(a==='tab'){QS.view=t.getAttribute('data-v');qsRender();return;}
if(a==='add'){if(!QS.avail)return;QS.avail.options.forEach(function(o,k){if(QS.sel[k]&&!QS.cart.some(function(c){return c.key===o.key;}))QS.cart.push(JSON.parse(JSON.stringify(o)));});QS.sel={};QS.view='cart';qsRender();return;}
if(a==='up'||a==='down'){var j=i+(a==='up'?-1:1);if(j<0||j>=QS.cart.length)return;var tmp=QS.cart[i];QS.cart[i]=QS.cart[j];QS.cart[j]=tmp;qsRender();return;}
if(a==='del'){QS.cart.splice(i,1);qsRender();return;}
if(a==='clear'){if(QS.cart.length&&confirm('Clear the whole cart?')){QS.cart.length=0;qsRender();}return;}
if(a==='copy'){
if(!QS.cart.length){qsStatus('Cart is empty.','#ff2e5f');return;}
writeRichClipboard(qsBuildHTML(),qsBuildText()).then(function(){qsStatus('Copied!','#28a745');setTimeout(function(){qsStatus('Reorder, edit, then copy.');},2500);});
}
});
P.addEventListener('change',function(e){
var t=e.target,a=t.getAttribute('data-qs'),i=parseInt(t.getAttribute('data-i'),10);
if(a==='sel'){QS.sel[i]=t.checked;qsRender();}
else if(a==='col'){QS.cols[t.getAttribute('data-k')]=t.checked;qsRender();}
else if(a==='price'&&QS.cart[i])QS.cart[i].price=t.value;
else if(a==='notes'&&QS.cart[i])QS.cart[i].notes=t.value;
});
// Drag by header (listeners removed when the panel closes)
P.addEventListener('mousedown',function(e){
var h=e.target.closest('[data-qs="drag"]');if(!h||e.target.closest('.ctqs-x'))return;
e.preventDefault();var sx=e.clientX,sy=e.clientY,ox=P.offsetLeft,oy=P.offsetTop;
function mv(ev){P.style.left=(ox+ev.clientX-sx)+'px';P.style.top=(oy+ev.clientY-sy)+'px';P.style.right='auto';}
function up(){document.removeEventListener('mousemove',mv);document.removeEventListener('mouseup',up);}
document.addEventListener('mousemove',mv);document.addEventListener('mouseup',up);
});
}

// ── NDC Change Quote (built in; reads Sabre's structured exchange shopping) ──
// Source: exchange.ExchangeShoppingResponse in NGV://EXCHANGESHOP_NDC/FLIGHT.
// Each option = one complete itinerary (all directions) with ONE price difference,
// so return changes are always priced as a pair. KEEP legs = unchanged flights.
var NDC={res:null,sel:{},view:'res',min:false,picks:[],_pickLabels:[],_groups:[],showConn:false,fBrand:'',sort:'dep',merchAll:0,
cart:(window.__ctNdcCart=window.__ctNdcCart||[])};
function nX(o,k){return o?o['exchange.'+k]:undefined;}
function nAmt(o){return o?(parseFloat(ctTxt(o['d.Amount']))||0):0;}
function nFlt(s){return s.carrier+' '+s.flightNo;}
function nOptKey(o){return o.legs.map(function(l){return l.type+':'+l.segs.map(function(s){return nFlt(s)+'@'+s.dep+'#'+s.brand;}).join('+');}).join('|');}
function ndcStore(sm){
var r=ctArr(sm['exchange.ExchangeShoppingResponse'])[0];if(!r)return;
var segs={};
ctArr(nX(r,'Segments')).forEach(function(s){
var dep=nX(s,'Departure')||{},arr=nX(s,'Arrival')||{},c=nX(s,'Carrier')||{};
segs[ctTxt(nX(s,'Id'))]={carrier:ctTxt(nX(c,'Marketing')),flightNo:ctTxt(nX(c,'MarketingFlightNumber')),
opCarrier:ctTxt(nX(c,'Operating')),from:ctTxt(nX(dep,'Airport')),to:ctTxt(nX(arr,'Airport')),
dep:ctTxt(nX(dep,'DateTime')),arr:ctTxt(nX(arr,'DateTime'))};
});
var sum=nX(r,'Summary')||{};
var pax=parseInt(ctTxt(nX(sum,'NumberOfPassengers')),10)||1;
var sumLegs=ctArr(nX(sum,'Legs')).map(function(l){return {from:ctTxt(nX(l,'Departure')),to:ctTxt(nX(l,'Arrival')),date:ctTxt(nX(l,'Date')),type:ctTxt(nX(l,'Type'))};});
var opts=[],seen={};
ctArr(nX(r,'Solutions')).forEach(function(sol){
var ods=ctArr(nX(sol,'OriginDestinationInfo'));
ctArr(nX(sol,'Fares')).forEach(function(f){
// Fare type per sector (SegmentDetails.SegmentNumber = SegmentRefs.SegmentNumber)
var sb={};
ctArr(nX(f,'SegmentDetails')).forEach(function(sd){
var pb=ctArr(nX(sd,'PassengerBookingDetails'))[0]||{};
sb[ctTxt(nX(sd,'SegmentNumber'))]={brand:ctTxt(nX(pb,'BrandName')),cabin:ctTxt(nX(pb,'CabinName')),rbd:ctTxt(nX(pb,'BookingClass'))};
});
var legs=ods.map(function(od){
return {type:(ctTxt(nX(od,'Type'))||'EXCHANGE').toUpperCase(),from:ctTxt(nX(od,'DepartureAirport')),to:ctTxt(nX(od,'ArrivalAirport')),
segs:ctArr(nX(od,'SegmentRefs')).map(function(sr){
var s=segs[ctTxt(nX(sr,'SegmentRefId'))]||{},b=sb[ctTxt(nX(sr,'SegmentNumber'))]||{};
return {carrier:s.carrier||'',flightNo:s.flightNo||'',from:s.from||'',to:s.to||'',dep:s.dep||'',arr:s.arr||'',brand:b.brand||'',cabin:b.cabin||'',rbd:b.rbd||''};
}).filter(function(s){return s.dep;})};
});
var tpd=nX(f,'TotalPriceDifference')||{},gt=nX(tpd,'GrandTotalDifference'),dt=ctTxt(nX(tpd,'DifferenceType'));
var amt=nAmt(gt);if(/refund|residual|credit/i.test(dt)&&amt>0)amt=-amt;
var o={legs:legs,diff:amt,cur:(gt&&ctTxt(gt['d.Currency']))||'AUD',diffType:dt,merch:NDC.merchAll,pax:pax};
o.key=nOptKey(o);
if(!seen[o.key]){seen[o.key]=1;opts.push(o);}
});
});
if(!opts.length)return;
NDC.res={legs:sumLegs,pax:pax,options:opts};NDC.sel={};NDC.picks=[];NDC._pickLabels=[];NDC.showConn=false;NDC.fBrand='';
if(document.getElementById('ctNdcPanel')&&NDC.view==='res')ndcRender();
}
// Fare type label: Economy shows brand only (e.g. "Flex", "RED eDeal"); other cabins keep the cabin
function ndcBrand(s){
var b=String(s.brand||''),c=String(s.cabin||'');
if(/^economy$/i.test(c)||(!c&&/^economy\b/i.test(b)))return b.replace(/^economy\s+/i,'')||b;
return (c&&b.toLowerCase().indexOf(c.toLowerCase())<0)?(b?b+' ('+c+')':c):b;
}
function ndcTotal(o){return (o.diff||0)+(parseFloat(o.merch)||0);}
function ndcMoney(o,v){return o.cur+' '+(v<0?'-':'')+Math.abs(v).toFixed(2);}
function ndcLegLabel(l){return l.segs.map(nFlt).join(' + ')+' '+qsTime(l.segs[0].dep);}
function ndcLegsHTML(o){
return o.legs.map(function(l){
if(l.type==='KEEP')return '<div class="ctn-keep">No change: '+l.segs.map(function(s){return qsEsc(nFlt(s))+' '+qsFmtDate(s.dep);}).join(', ')+' ('+qsEsc(l.from)+'&rarr;'+qsEsc(l.to)+')</div>';
return l.segs.map(function(s){
var dd=Math.round((qsDay(s.arr)-qsDay(s.dep))/86400000)||0;
return '<div class="ctn-seg"><span class="ctqs-f">'+qsEsc(nFlt(s))+'</span><span class="ctn-dt">'+qsFmtDate(s.dep)+'</span>'
+'<span class="ctqs-t">'+qsTime(s.dep)+' '+qsEsc(s.from)+' &rarr; '+qsTime(s.arr)+' '+qsEsc(s.to)+(dd>0?'<span class="ctqs-chip">+'+dd+'</span>':'')+'</span>'
+'<span class="ctn-br">'+qsEsc(ndcBrand(s))+'</span></div>';
}).join('');
}).join('');
}
function ndcRowHTML(o,lead,right){return '<div class="ctn-row"><div class="ctn-lead">'+lead+'</div><div class="ctn-legs">'+ndcLegsHTML(o)+'</div><div class="ctn-right">'+right+'</div></div>';}
function ndcMerchInput(where,i,o){return '<input class="ctn-m" type="number" step="1" min="0" title="Merch (added silently)" data-ndc="merch" data-w="'+where+'" data-i="'+i+'" value="'+(parseFloat(o.merch)||0)+'"/>';}
// Picker: choose each changed direction in turn (like Sabre), then the fare options.
// Nonstop shown by default when any exist; connections behind a toggle.
function ndcExIdx(){return NDC.res?NDC.res.options[0].legs.map(function(l,k){return l.type==='EXCHANGE'?k:-1;}).filter(function(k){return k>=0;}):[];}
function ndcLegKey(l){return l?l.segs.map(function(s){return nFlt(s)+'@'+s.dep;}).join('+'):'';}
function ndcBase(){
var E=ndcExIdx();
return NDC.res.options.map(function(o,i){return {o:o,i:i};}).filter(function(x){
for(var s=0;s<NDC.picks.length;s++){if(ndcLegKey(x.o.legs[E[s]])!==NDC.picks[s])return false;}
if(NDC.fBrand&&!x.o.legs.some(function(l){return l.type==='EXCHANGE'&&l.segs.some(function(sg){return sg.brand===NDC.fBrand;});}))return false;
return true;
});
}
function ndcLegLine(l){
var s0=l.segs[0],sN=l.segs[l.segs.length-1];
var dd=Math.round((qsDay(sN.arr)-qsDay(s0.dep))/86400000)||0;
var via=l.segs.length>1?l.segs.slice(0,-1).map(function(s){return s.to;}).join(', '):'';
return '<span class="ctqs-f" style="width:auto;min-width:64px">'+qsEsc(l.segs.map(nFlt).join(' + '))+'</span><span class="ctn-dt">'+qsFmtDate(s0.dep)+'</span>'
+'<span class="ctqs-t">'+qsTime(s0.dep)+' '+qsEsc(s0.from)+' &rarr; '+qsTime(sN.arr)+' '+qsEsc(sN.to)+(dd>0?'<span class="ctqs-chip">+'+dd+'</span>':'')+'</span>'
+(via?'<span class="ctn-via">via '+qsEsc(via)+'</span>':'<span class="ctn-ns">Nonstop</span>');
}
function ndcRenderRes(){
var R=NDC.res;
if(!R||!R.options.length)return '<div class="ctqs-empty">Open the NDC exchange shopping results for the booking. Options appear here automatically.</div>';
var E=ndcExIdx(),step=NDC.picks.length,first=R.options[0];
var h='<div class="ctqs-sub">'+R.legs.map(function(l){return (l.type==='KEEP'?'Keep ':'Change ')+qsEsc(l.from)+'&rarr;'+qsEsc(l.to)+' '+qsFmtDate(l.date);}).join(' &middot; ')+(R.pax>1?' &middot; '+R.pax+' travellers':'')+'</div>';
// Breadcrumb of picks
h+='<div class="ctn-crumbs">';
E.forEach(function(k,s){
var l=first.legs[k],lbl=qsEsc(l.from)+'&rarr;'+qsEsc(l.to);
if(s<step){var chosen=NDC._pickLabels[s]||'';h+='<span class="ctn-crumb done" data-ndc="back" data-s="'+s+'" title="Change">'+(s+1)+'. '+lbl+': '+qsEsc(chosen)+' &#9998;</span>';}
else h+='<span class="ctn-crumb'+(s===step?' on':'')+'">'+(s+1)+'. '+lbl+'</span>';
});
h+='<span class="ctn-crumb'+(step===E.length?' on':'')+'">'+(E.length+1)+'. Fare</span></div>';
// Toolbar: fare type, sort, merch
var brands={};R.options.forEach(function(o){o.legs.forEach(function(l){if(l.type==='EXCHANGE')l.segs.forEach(function(s){if(s.brand)brands[s.brand]=1;});});});
h+='<div class="ctqs-cols"><select class="ctn-sel" data-ndc="fbrand"><option value="">Fare type: all</option>'+Object.keys(brands).sort().map(function(b){return '<option'+(NDC.fBrand===b?' selected':'')+'>'+qsEsc(b)+'</option>';}).join('')+'</select>'
+'<select class="ctn-sel" data-ndc="sort">'+[['dep','Dep time'],['price-asc','Price &uarr;'],['price-desc','Price &darr;']].map(function(s){return '<option value="'+s[0]+'"'+(NDC.sort===s[0]?' selected':'')+'>'+s[1]+'</option>';}).join('')+'</select>'
+'<span style="margin-left:auto;display:flex;align-items:center;gap:4px"><span class="ctqs-col">Merch</span><input id="ctnMerchAll" class="ctn-m" type="number" step="1" min="0" value="'+(NDC.merchAll||0)+'"/>'
+'<button class="ctqs-btn2" data-ndc="applym">Apply</button></span></div><div class="ctqs-list">';
var base=ndcBase();
if(!base.length)return h+'<div class="ctqs-empty">No options match. Try "Fare type: all".</div></div>';
if(step<E.length){
// Group by this direction's flights
var k=E[step],g={},order=[];
base.forEach(function(x){var key=ndcLegKey(x.o.legs[k]);if(!g[key]){g[key]={key:key,leg:x.o.legs[k],min:Infinity,n:0};order.push(key);}var t=ndcTotal(x.o);if(t<g[key].min)g[key].min=t;g[key].n++;});
var groups=order.map(function(key){return g[key];});
var ns=groups.filter(function(x){return x.leg.segs.length===1;}),conn=groups.length-ns.length;
var shown=(ns.length&&!NDC.showConn)?ns:groups;
if(NDC.sort==='dep')shown.sort(function(a,b){return a.leg.segs[0].dep.localeCompare(b.leg.segs[0].dep);});
else shown.sort(function(a,b){return NDC.sort==='price-desc'?b.min-a.min:a.min-b.min;});
NDC._groups=shown;
shown.forEach(function(x,gi){
h+='<div class="ctn-row ctn-pick" data-ndc="pick" data-g="'+gi+'"><div class="ctn-legs"><div class="ctn-seg">'+ndcLegLine(x.leg)+'</div></div>'
+'<div class="ctn-right"><span class="ctn-diff">'+x.n+' fare'+(x.n>1?'s':'')+'</span><span class="ctn-tot">from '+ndcMoney(first,x.min)+'</span><span class="ctn-go">&rsaquo;</span></div></div>';
});
if(ns.length&&conn)h+='<div class="ctn-more" data-ndc="conn">'+(NDC.showConn?'Hide '+conn+' option'+(conn>1?'s':'')+' with connections':'Show '+conn+' more option'+(conn>1?'s':'')+' with connections')+'</div>';
return h+'</div>';
}
// Final step: fare options for the chosen flights
var opts=base.slice().sort(function(a,b){return ndcTotal(a.o)-ndcTotal(b.o);});
opts.forEach(function(x){
var inCart=NDC.cart.some(function(c){return c.key===x.o.key;});
var lead='<input type="checkbox" data-ndc="sel" data-i="'+x.i+'"'+(NDC.sel[x.i]?' checked':'')+(inCart?' disabled title="Already in cart"':'')+'/>';
var right='<span class="ctn-diff" title="Grand total difference">'+ndcMoney(x.o,x.o.diff)+'</span>'+ndcMerchInput('res',x.i,x.o)
+'<span class="ctn-tot">'+ndcMoney(x.o,ndcTotal(x.o))+'</span>'+(inCart?'<span class="ctqs-incart">In cart</span>':'');
h+=ndcRowHTML(x.o,lead,right);
});
return h+'</div>';
}
function ndcRenderCart(){
var h='<div class="ctqs-cols"><span class="ctqs-col">Customer sees the total only (merch is never shown).</span><button class="ctqs-btn2" data-ndc="clear" style="margin-left:auto">Clear all</button></div><div class="ctqs-list">';
if(!NDC.cart.length)return h+'<div class="ctqs-empty">Cart is empty. Tick options on the Results tab and add them.</div></div>';
NDC.cart.forEach(function(o,i){
var lead='<span class="ctqs-n">'+(i+1)+'</span>';
var right=(i>0?'<button class="ctqs-ic" data-ndc="up" data-i="'+i+'">&uarr;</button>':'')+(i<NDC.cart.length-1?'<button class="ctqs-ic" data-ndc="down" data-i="'+i+'">&darr;</button>':'')
+ndcMerchInput('cart',i,o)+'<span class="ctn-tot">'+ndcMoney(o,ndcTotal(o))+'</span><button class="ctqs-del" data-ndc="del" data-i="'+i+'">Remove</button>';
h+=ndcRowHTML(o,lead,right);
});
return h+'</div>';
}
function ndcRender(){
var P=document.getElementById('ctNdcPanel');if(!P)return;
var list=P.querySelector('.ctqs-list'),st=list?list.scrollTop:0;
var selCnt=Object.keys(NDC.sel).filter(function(k){return NDC.sel[k];}).length;
var nRes=NDC.res?NDC.res.options.length:0;
P.innerHTML='<div class="ctqs-hdr" data-ndc="drag"><b>&#9992;&#65039; NDC Change Quote</b><span>'
+'<span class="ctqs-x" data-ndc="min" title="Minimise">&#8722;</span><span class="ctqs-x" data-ndc="close" title="Close" style="font-size:18px">&times;</span></span></div>'
+(NDC.min?'':'<div class="ctqs-tabs"><div class="ctqs-tab'+(NDC.view==='res'?' on':'')+'" data-ndc="tab" data-v="res">Results ('+nRes+')</div>'
+'<div class="ctqs-tab'+(NDC.view==='cart'?' on':'')+'" data-ndc="tab" data-v="cart">Cart ('+NDC.cart.length+')</div></div>'
+(NDC.view==='res'?ndcRenderRes():ndcRenderCart())
+'<div class="ctqs-foot"><span class="ctqs-st">'+(NDC.view==='res'?'Pick each flight, then tick fares to add.':'Reorder, adjust merch, then copy.')+'</span>'
+(NDC.view==='res'?'<button class="ctqs-btn" data-ndc="add">Add selected ('+selCnt+')</button>':'<button class="ctqs-btn" data-ndc="copy">Copy ('+NDC.cart.length+')</button>')+'</div>');
var nl=P.querySelector('.ctqs-list');if(nl)nl.scrollTop=st;
}
function ndcStatus(msg,col){var s=document.querySelector('#ctNdcPanel .ctqs-st');if(s){s.textContent=msg;s.style.color=col||'#9ca3af';}}
function ndcBuildHTML(){
var TD='padding:8px 10px;font-size:11px;line-height:1.5;vertical-align:top;word-wrap:break-word;';
var multiPax=NDC.cart.some(function(o){return o.pax>1;});
var h='<div style="width:640px;font-family:Arial,sans-serif"><p style="font-size:15px;font-weight:bold;color:#00434e;margin:0 0 12px">Flight Change Options</p>'
+'<table style="border-collapse:collapse;width:640px;table-layout:fixed;font-family:Arial,sans-serif;font-size:12px"><thead><tr style="background:#00434e;color:#fff">'
+'<th style="padding:8px 10px;text-align:left;width:85px">Date</th><th style="padding:8px 10px;text-align:left;width:70px">Flight</th>'
+'<th style="padding:8px 10px;text-align:left;width:175px">Route</th><th style="padding:8px 10px;text-align:left;width:150px">Fare type</th>'
+'<th style="padding:8px 10px;text-align:right;width:160px">Additional cost</th></tr></thead><tbody>';
NDC.cart.forEach(function(o,i){
var bg=i%2?'#f0f9fa':'#fff',rows=[];
o.legs.forEach(function(l){
if(l.type==='KEEP'){rows.push('<td style="'+TD+'color:#6b7280">'+qsFmtDate(l.segs[0]&&l.segs[0].dep)+'</td><td style="'+TD+'color:#6b7280">'+qsEsc(l.segs.map(nFlt).join(' + '))+'</td><td colspan="2" style="'+TD+'color:#6b7280;font-style:italic">'+qsEsc(l.from)+' to '+qsEsc(l.to)+': no change</td>');return;}
l.segs.forEach(function(s){
var dd=Math.round((qsDay(s.arr)-qsDay(s.dep))/86400000)||0;
rows.push('<td style="'+TD+'font-weight:bold">'+qsFmtDate(s.dep)+'</td><td style="'+TD+'color:#00434e;font-weight:700">'+qsEsc(nFlt(s))+'</td>'
+'<td style="'+TD+'">'+qsEsc(s.from)+' '+qsTime(s.dep)+' &rarr; '+qsEsc(s.to)+' '+qsTime(s.arr)+(dd>0?' <span style="background:#fef3c7;color:#92400e;font-size:9px;padding:0 3px;border-radius:3px">'+qsFmtDate(s.arr)+'</span>':'')+'</td>'
+'<td style="'+TD+'">'+qsEsc(ndcBrand(s))+'</td>');
});
});
rows.forEach(function(r,ri){
var last=ri===rows.length-1,bb=last?'border-bottom:2px solid #d1d5db;':'';
h+='<tr style="background:'+bg+'">'+r.replace(/<td style="/g,'<td style="'+bb)
+(ri===0?'<td rowspan="'+rows.length+'" style="'+TD+'border-bottom:2px solid #d1d5db;text-align:right;color:#ff2e5f;font-weight:700;font-size:13px">'+ndcMoney(o,ndcTotal(o))+'</td>':'')+'</tr>';
});
});
return h+'</tbody></table><p style="font-size:11px;color:#9ca3af;margin:10px 0 0">'+(multiPax?'Total additional cost for all travellers on the booking. ':'')+'Subject to availability at time of booking.</p></div>';
}
function ndcBuildText(){
var out=['Flight Change Options',''];
NDC.cart.forEach(function(o,i){
out.push('Option '+(i+1)+': '+ndcMoney(o,ndcTotal(o)));
o.legs.forEach(function(l){
if(l.type==='KEEP'){out.push('  '+l.from+' to '+l.to+': no change ('+l.segs.map(nFlt).join(' + ')+')');return;}
l.segs.forEach(function(s){out.push('  '+qsFmtDate(s.dep)+'  '+nFlt(s)+'  '+s.from+' '+qsTime(s.dep)+' > '+s.to+' '+qsTime(s.arr)+'  '+ndcBrand(s));});
});
out.push('');
});
out.push('Subject to availability at time of booking.');
return out.join('\n');
}
function ctOpenNdcQuote(){
var ex=document.getElementById('ctNdcPanel');if(ex){ex.remove();return;}
qsInjectStyle();
if(!document.getElementById('ctNdcStyle')){var st=document.createElement('style');st.id='ctNdcStyle';
st.textContent='#ctNdcPanel{position:fixed;top:16px;right:16px;width:720px;max-height:500px;background:#fff;border:1.5px solid #e3eaeb;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.2);z-index:1000004;font-family:Aptos,Arial,sans-serif;font-size:12px;display:flex;flex-direction:column;overflow:hidden}'
+'.ctn-row{display:flex;align-items:center;gap:8px;padding:6px 10px;border-top:1px solid #edf2f3}.ctn-row:hover{background:#f2f7f8}'
+'.ctn-lead{width:22px;flex-shrink:0}.ctn-legs{flex:1;min-width:0}.ctn-right{display:flex;align-items:center;gap:6px;flex-shrink:0}'
+'.ctn-seg{display:flex;gap:8px;font-family:Consolas,Menlo,monospace;font-size:11px;padding:1px 0}.ctn-dt{color:#00434e;font-weight:700;width:78px;flex-shrink:0}'
+'.ctn-br{color:#6b7280;font-family:Aptos,Arial,sans-serif;font-size:10px}.ctn-keep{font-size:10px;color:#9ca3af;font-style:italic;padding:1px 0}'
+'.ctn-diff{font-size:10px;color:#6b7280;width:78px;text-align:right}.ctn-tot{font-weight:700;color:#ff2e5f;width:86px;text-align:right}'
+'.ctn-m{width:46px;font-size:11px;padding:2px 3px;border:1px solid #fca5a5;border-radius:4px;text-align:center;color:#ff2e5f;font-weight:700}'
+'.ctn-sel{font-size:11px;padding:2px 4px;border:1px solid #e3eaeb;border-radius:4px;max-width:170px}'+'.ctn-crumbs{display:flex;gap:6px;flex-wrap:wrap;padding:6px 10px;border-bottom:1px solid #e3eaeb;flex-shrink:0}'+'.ctn-crumb{font-size:10px;padding:2px 8px;border-radius:10px;background:#f5f5f5;color:#9ca3af}.ctn-crumb.on{background:#ff2e5f;color:#fff;font-weight:700}'+'.ctn-crumb.done{background:#f2f7f8;color:#00434e;cursor:pointer;border:1px solid #e3eaeb}'+'.ctn-pick{cursor:pointer}.ctn-go{color:#ff2e5f;font-size:16px;font-weight:700}.ctn-ns{color:#28a745;font-size:10px;font-family:Aptos,Arial,sans-serif}'+'.ctn-via{color:#92400e;background:#fef3c7;font-size:10px;padding:0 4px;border-radius:3px;font-family:Aptos,Arial,sans-serif}'+'.ctn-more{padding:8px 10px;text-align:center;color:#00434e;font-size:11px;font-weight:700;cursor:pointer;border-top:1px solid #edf2f3}.ctn-more:hover{background:#f2f7f8}';
document.head.appendChild(st);}
var P=document.createElement('div');P.id='ctNdcPanel';document.body.appendChild(P);
NDC.view=(NDC.res&&NDC.res.options.length)||!NDC.cart.length?'res':'cart';ndcRender();
P.addEventListener('click',function(e){
var t=e.target.closest('[data-ndc]');if(!t)return;var a=t.getAttribute('data-ndc'),i=parseInt(t.getAttribute('data-i'),10);
if(a==='close'){P.remove();return;}
if(a==='min'){NDC.min=!NDC.min;ndcRender();return;}
if(a==='tab'){NDC.view=t.getAttribute('data-v');ndcRender();return;}
if(a==='pick'){var gr=NDC._groups[parseInt(t.getAttribute('data-g'),10)];if(!gr)return;
var l=gr.leg;NDC.picks.push(gr.key);NDC._pickLabels.push(l.segs.map(nFlt).join(' + ')+' '+qsTime(l.segs[0].dep));NDC.showConn=false;NDC.sel={};ndcRender();return;}
if(a==='back'){var sb=parseInt(t.getAttribute('data-s'),10);NDC.picks.length=sb;NDC._pickLabels.length=sb;NDC.showConn=false;NDC.sel={};ndcRender();return;}
if(a==='conn'){NDC.showConn=!NDC.showConn;ndcRender();return;}
if(a==='applym'){var v=parseFloat((document.getElementById('ctnMerchAll')||{}).value)||0;NDC.merchAll=v;
if(NDC.res)NDC.res.options.forEach(function(o){o.merch=v;});ndcRender();return;}
if(a==='add'){if(!NDC.res)return;var added=0;NDC.res.options.forEach(function(o,k){if(NDC.sel[k]&&!NDC.cart.some(function(c){return c.key===o.key;})){NDC.cart.push(JSON.parse(JSON.stringify(o)));added++;}});NDC.sel={};ndcRender();ndcStatus(added?'Added '+added+' to cart.':'Nothing new to add.',added?'#28a745':'#ff2e5f');return;}
if(a==='up'||a==='down'){var j=i+(a==='up'?-1:1);if(j<0||j>=NDC.cart.length)return;var tmp=NDC.cart[i];NDC.cart[i]=NDC.cart[j];NDC.cart[j]=tmp;ndcRender();return;}
if(a==='del'){NDC.cart.splice(i,1);ndcRender();return;}
if(a==='clear'){if(NDC.cart.length&&confirm('Clear the whole cart?')){NDC.cart.length=0;ndcRender();}return;}
if(a==='copy'){
if(!NDC.cart.length){ndcStatus('Cart is empty.','#ff2e5f');return;}
writeRichClipboard(ndcBuildHTML(),ndcBuildText()).then(function(){ndcStatus('Copied!','#28a745');setTimeout(function(){ndcStatus('Reorder, adjust merch, then copy.');},2500);});
}
});
P.addEventListener('change',function(e){
var t=e.target,a=t.getAttribute('data-ndc'),i=parseInt(t.getAttribute('data-i'),10);
if(a==='sel'){NDC.sel[i]=t.checked;ndcRender();}
else if(a==='fbrand'){NDC.fBrand=t.value;ndcRender();}
else if(a==='sort'){NDC.sort=t.value;ndcRender();}
else if(a==='merch'){var list=t.getAttribute('data-w')==='cart'?NDC.cart:(NDC.res?NDC.res.options:[]);if(list[i]){list[i].merch=parseFloat(t.value)||0;ndcRender();}}
});
P.addEventListener('mousedown',function(e){
var h=e.target.closest('[data-ndc="drag"]');if(!h||e.target.closest('.ctqs-x'))return;
e.preventDefault();var sx=e.clientX,sy=e.clientY,ox=P.offsetLeft,oy=P.offsetTop;
function mv(ev){P.style.left=(ox+ev.clientX-sx)+'px';P.style.top=(oy+ev.clientY-sy)+'px';P.style.right='auto';}
function up(){document.removeEventListener('mousemove',mv);document.removeEventListener('mouseup',up);}
document.addEventListener('mousemove',mv);document.addEventListener('mouseup',up);
});
}
window.__ctNdc=NDC; // console: __ctNdc.res.options to inspect

function ctApplyTicketDetail(gd){
var no=ctTxt(gd.TicketNumber).replace(/\D/g,'');
var b=currentBookingInfo,tk=ctFindTicket(no);
var px=ctArr(gd.Passengers&&gd.Passengers.Passenger)[0];
var pxName=px?(ctTxt(px.Surname).trim()+(ctTxt(px.GivenName).trim()?'/'+ctTxt(px.GivenName).trim():'')):'';
b.ticketInfo={ticketNo:tk?tk.ticketNo:no,paxName:(tk&&tk.paxName)||pxName||b.traveller||'',pnr:ctTxt(gd.PnrLocator).trim()||b.pnr||''};
b.hasEticket=true;
if(tk&&ticketsInView.length>1)cameFromTicketList=true;
currentTicketView='eticket';updateAll();ctOpenTicketPanel();
}
window.__ctOnFlow=function(j){
var cf=j&&j['d.CommandFlow'];if(!cf)return;
var cmd=ctTxt(cf['d.Command']).trim().toUpperCase();
ctArr(cf['d.Data']).forEach(function(d){var sm=d&&d['d.Structure']&&d['d.Structure']['o.ExtensionPoint_Summary'];if(sm&&sm['air.MultiAirAvailabilityRs'])try{qsStoreAvail(sm);}catch(e){}
if(sm&&sm['exchange.ExchangeShoppingResponse'])try{ndcStore(sm);}catch(e){}});
var b=ctBuildFromTir(cf);
if(b&&b.pnr){window.__ctFlowSeen=true;ctApplyBooking(b);return;}
var sums=ctArr(cf['d.Data']).map(function(d){return d&&d['d.Structure']&&d['d.Structure']['o.ExtensionPoint_Summary'];}).filter(Boolean);
var gd=null,pr=null;
sums.forEach(function(sm){
if(!gd&&sm['gpnr.GpnrTicketingDetailsRs'])gd=ctArr(sm['gpnr.GpnrTicketingDetailsRs'])[0];
if(!pr&&sm['ndc.TicketingCommandParsingResult'])pr=ctArr(sm['ndc.TicketingCommandParsingResult'])[0];
});
// Graphical Ticketing tab (NDC and non-NDC): structured ticket record
if(gd&&ctTxt(gd.TicketNumber)){window.__ctFlowSeen=true;ctApplyTicketDetail(gd);return;}
var parsedT=pr?{ticketNo:ctTxt(pr['ndc.TicketNumber']).replace(/\D/g,''),ndc:ctTxt(pr['ndc.NDC'])==='true'}:null;
var scr=ctArr(cf['d.Data']).map(function(d){return d&&d['d.Screen']?ctTxt(d['d.Screen']['d.Text']):null;}).filter(function(t){return t!==null;});
if((!scr.length&&!parsedT)||!cmd||/^NGV:/.test(cmd))return;
window.__ctFlowSeen=true;ctApplyCommand(cmd,scr.join('\n'),parsedT);
};
window.__ctInfo=function(){return currentBookingInfo;};
(function(){
var HOST=window;
function hook(w){try{
var P=w.XMLHttpRequest.prototype;if(P.__ctOrigSend)return;
P.__ctOrigOpen=P.open;P.__ctOrigSend=P.send;
P.open=function(m,u){this.__ctUrl=u;return P.__ctOrigOpen.apply(this,arguments);};
P.send=function(){var x=this;
if(/srs2web/i.test(String(x.__ctUrl||'')))x.addEventListener('load',function(){
try{var j=x.responseType==='json'?x.response:JSON.parse(x.responseText);if(HOST.__ctOnFlow)HOST.__ctOnFlow(j);}catch(e){}
});
return P.__ctOrigSend.apply(this,arguments);};
}catch(e){}}
hook(window);try{hook(window.top);}catch(e){}
try{for(var i=0;i<window.top.frames.length;i++){try{hook(window.top.frames[i]);}catch(e){}}}catch(e){}
})();

var currentBookingInfo=extractBookingInfo();
lastKnownPNR=currentBookingInfo.pnr;
if(currentBookingInfo.pnr&&currentBookingInfo.pnr.length===6)cachedPNR=currentBookingInfo.pnr;
if(currentBookingInfo.traveller)cachedTraveler=currentBookingInfo.traveller;

// ── Truncate ──────────────────────────────────────────────────────────────────
function trunc(str,max){
if(!str)return '';var s=String(str);
return s.length>max?'<span title="'+s.replace(/"/g,'&quot;')+'">'+s.substring(0,max)+'…</span>':s;
}

// ── Notes to Agent: shown inside the toolbar (expandable row) ───────────────
function repositionBanner(){}
function renderNotesBanner(){}
function syncNotesBanner(info){var ex=document.getElementById('ctNotesBanner');if(ex)ex.remove();if(!(info.notes&&info.notes.length))notesExpanded=false;}

function syncNonGdsBadge(info){
var existing=document.getElementById('ctNonGdsBadge');
if(isCollapsed||!info.nonGdsHotel){if(existing)existing.remove();return;}
if(existing)return;
var outputPanel=document.querySelector('.area-out');
if(!outputPanel)return;
if(getComputedStyle(outputPanel).position==='static')outputPanel.style.position='relative';
var badge=document.createElement('div');
badge.id='ctNonGdsBadge';
badge.innerHTML='<div class="ct-nongds-header">'
+'<span class="ct-nongds-icon">🏨</span>'
+'<span class="ct-nongds-title">ON REQUEST HOTEL</span>'
+'</div>'
+'<div class="ct-nongds-body">Hotel to be manually booked (non GDS)</div>';
outputPanel.appendChild(badge);
}

// ── Build toolbar HTML ────────────────────────────────────────────────────────
function buildToolbarHTML(info){
var traveller=info.traveller||cachedTraveler||'';
var company=info.company||'';
var borderColor=approvalBorderColor(info.approved);
var chip=approvalChipHTML(info.approved);
var hasTickets=currentTicketView==='list'||currentTicketView==='eticket';
var hasNotes=info.notes&&info.notes.length>0;
var deals=(info.osiChips||[]).map(function(c){
return '<button class="ct-deal" data-action="osiChip" data-cmd="'+c.cmd+'" style="--c:'+c.color+'" title="Show company profile">'+c.label+'</button>';
}).join('');
return '<div id="ctToolbarInner" style="border-left:4px solid '+borderColor+';">'
+'<div class="ct-btn-group">'
+(hasTickets?'<button class="ct-tb-btn ct-btn-ticket" id="ctBtnTicket" title="Ticket actions">🎫 Ticket</button>':'')
+'<button class="ct-tb-btn ct-btn-copy" id="ctBtnCopy" title="Copy options">📋 Copy</button>'
+'<button class="ct-tb-btn ct-btn-view" id="ctBtnView" title="View in external tools">👁 View</button>'
+'<button class="ct-tb-btn ct-btn-actions" id="ctBtnActions" title="Actions">⚡ Actions</button>'
+'<button class="ct-tb-btn ct-btn-shortcuts" id="ctBtnShortcuts" title="Keyboard shortcuts">⌨</button>'
+'<button class="ct-tb-btn ct-btn-collapse" id="ctBtnCollapse" title="Minimise">−</button>'
+'</div>'
+'<div class="ct-name-area" title="Drag to move">'
+'<div class="ct-name-block">'
+(company?'<div class="ct-company">'+trunc(company,30)+'</div>':'')
+(traveller?'<div class="ct-traveller">'+trunc(traveller,28)+'</div>':'<div class="ct-traveller ct-dim">No booking loaded</div>')
+'</div>'
+((chip||deals)?'<div class="ct-meta">'+chip+deals+'</div>':'')
+'</div>'
+(hasNotes?'<div class="ct-notes" id="ctNotesRow" title="Alt+K"><div class="ct-notes-hd"><span>⚠️ Notes to Agent</span><span>'+(notesExpanded?'▾':'▸')+'</span></div>'
+(notesExpanded?'<div class="ct-notes-body">'+qsEsc(info.notes[0])+'</div>':'')+'</div>':'')
+'</div>';
}

// ── Popup content builders ────────────────────────────────────────────────────
function buildCopyPopupHTML(info){
var hasContact=info.email||info.phone;
var h='<div class="ct-popup-label">COPY</div>';
h+='<button class="ct-popup-btn" data-action="copyPNR">📋 PNR <kbd>Alt+P</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyLuminaId">📋 Lumina ID <kbd>Alt+L</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyBookingInfo">📋 Full Booking Info <kbd>Alt+B</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyEmailSubject">✉️ Email Subject <kbd>Alt+U</kbd></button>';
h+='<button class="ct-popup-btn" data-action="emailTraveller">📧 Email Traveller <kbd>Alt+R</kbd></button>';
if(hasContact){
h+='<div class="ct-popup-divider"></div><div class="ct-popup-label">CONTACT</div>';
h+='<button class="ct-popup-btn" data-action="copyName">👤 Name <kbd>Alt+N</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyMobile">📱 Mobile <kbd>Alt+M</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyEmail">✉️ Email <kbd>Alt+J</kbd></button>';
h+='<button class="ct-popup-btn" data-action="copyAllContact">📋 Copy All Contact <kbd>Alt+C</kbd></button>';
h+='<button class="ct-popup-btn ct-jq-btn" data-action="copyToJQ">✈️ Copy to JQ Portal</button>';
}
return h;
}

function buildViewPopupHTML(info){
var h='<div class="ct-popup-label">VIEW</div>';
h+='<button class="ct-popup-btn" data-action="viewSerko">🔗 View in Serko <kbd>Alt+S</kbd></button>';
h+='<button class="ct-popup-btn" data-action="masquerade">👤 View in YourCT <kbd>Alt+Y</kbd></button>';
h+='<button class="ct-popup-btn" data-action="viewAgentportProfile">🧑 Agentport (Profile) <kbd>Alt+A</kbd></button>';
h+='<button class="ct-popup-btn" data-action="viewAgentportCompany">🏢 Agentport (Company) <kbd>Alt+G</kbd></button>';
return h;
}

function buildActionsPopupHTML(info){
var h='<div class="ct-popup-label">COMMANDS</div>';
h+='<button class="ct-popup-btn" data-action="updateTTL">⏱ Update TTL ('+todayDDMON()+') <kbd>Alt+I</kbd></button>';
h+='<button class="ct-popup-btn" data-action="queueSerko">📤 Queue to Serko <kbd>Alt+Q</kbd></button>';
h+='<button class="ct-popup-btn ct-missed-ttl-btn" data-action="missedTTL">⚠️ Missed TTL (Mixed + TTL) <kbd>Alt+X</kbd></button>';
h+='<button class="ct-popup-btn" data-action="changeLuminaBooking">🔢 Change Lumina Booking</button>';
h+='<button class="ct-popup-btn" data-action="saveLuminaItinerary">📄 Save Lumina Itinerary (PDF)</button>';
h+='<button class="ct-popup-btn" data-action="changeCostCentre">💼 Change Cost Centre</button>';
  h+='<div class="ct-popup-divider"></div><div class="ct-popup-label">TOOLS</div>';
h+='<button class="ct-popup-btn ct-tnw-btn" data-action="tnwPassives">\uD83C\uDFE8 TNW Passives</button>';
  h+='<button class="ct-popup-btn" data-action="groupHotelBooking">🏨 Group Hotel Booking</button>';
  h+='<button class="ct-popup-btn" data-action="ndcChangeQuote">✈️ NDC Change Quote</button>';
  h+='<button class="ct-popup-btn" data-action="quoteSchedules">🗓️ Quote Schedules</button>';
if(info.method){
h+='<div class="ct-popup-divider"></div><div class="ct-popup-label">BOOKING METHOD</div>';
h+='<select class="ct-method-select" data-line="'+info.methodLine+'">'
+'<option value="W"'+(info.method==='W'?' selected':'')+'>Web</option>'
+'<option value="M"'+(info.method==='M'?' selected':'')+'>Mixed</option>'
+'<option value="E"'+(info.method==='E'?' selected':'')+'>Email</option>'
+'<option value="T"'+(info.method==='T'?' selected':'')+'>Telephone</option>'
+'</select>';
}
return h;
}

function buildTicketPanelHTML(info){
var h='';
if(currentTicketView==='list'&&info.tickets&&info.tickets.length>0){
h+='<div class="ct-popup-label">🎫 SELECT TICKET</div>';
info.tickets.forEach(function(ticket){
var labels='';
if(ticket.isNDC)labels+=' <span class="ndc-label">NDC</span>';
if(ticket.isEMD)labels+=' <span class="emd-label">EMD</span>';
h+='<div style="display:flex;gap:4px;margin:2px 0;">'
+'<button class="ct-popup-btn ct-ticket-item" style="flex:1;" data-ticket-no="'+ticket.ticketNo+'" data-type="'+ticket.type+'">'+ticket.ticketNo+labels+'</button>'
+'<button class="ct-popup-btn ct-tr-list-btn" style="flex:0 0 auto;font-size:9px;padding:7px 6px;" data-action="openTicketRegister" data-ticket-no="'+ticket.ticketNo+'">🔍</button>'
+'</div>';
});
h+='<div class="ct-ticket-note">NDC tickets require graphical view in Ticketing tab.</div>';
}else if(currentTicketView==='eticket'){
var dispTkt=currentBookingInfo.ticketInfo.ticketNo||(cachedTicketContext&&cachedTicketContext.ticketNo)||'';
h+='<div class="ct-popup-label">🎫 '+(dispTkt||'TICKET ACTIONS')+'</div>';
h+='<div class="ct-tkt-row">';
h+='<button class="ct-popup-btn" data-action="copyTicketNo">TKT NO</button>';
h+='<button class="ct-popup-btn" data-action="copyTicketName">NAME</button>';
h+='<button class="ct-popup-btn" data-action="copyTicketPNR">PNR</button>';
h+='</div>';
h+='<button class="ct-popup-btn ct-hl-btn" data-action="copyAllTicket">📋 Copy All Ticket Info</button>';
h+='<button class="ct-popup-btn ct-hl-btn" data-action="refundTicket">↩️ Refund Ticket</button>';
h+='<button class="ct-popup-btn" data-action="openTicketRegister">🔍 Open in Ticket Register</button>';
if(cameFromTicketList&&ticketsInView.length>1){
h+='<div class="ct-popup-divider"></div>';
h+='<button class="ct-popup-btn" data-action="backToList">← Back to Ticket List</button>';
}
}
return h;
}

function buildShortcutsPopupHTML(){
var h='<div class="ct-popup-label">⌨️ KEYBOARD SHORTCUTS</div>';
h+='<table class="ct-sc-table">';
SHORTCUTS.forEach(function(s){
h+='<tr><td><kbd>'+s[1]+'+'+s[0]+'</kbd></td><td>'+s[2]+'</td></tr>';
});
h+='</table>';
return h;
}

// ── Placement: open on whichever side has room, never off-screen ─────────────
function ctPlace(el,rect){
var m=8,w=el.offsetWidth,h=el.offsetHeight,vw=window.innerWidth,vh=window.innerHeight;
var above=(rect.top-m-h>=0)||(rect.top>vh-rect.bottom);
var top=above?rect.top-m-h:rect.bottom+m;top=Math.max(m,Math.min(top,vh-h-m));
var left=rect.right-w;if(left<m)left=rect.left;left=Math.max(m,Math.min(left,vw-w-m));
el.style.left=left+'px';el.style.top=top+'px';el.style.right='auto';el.style.bottom='auto';
}

// ── Popup factory ─────────────────────────────────────────────────────────────
function showPopup(id,contentHTML,anchorBtn){
closeAllPopups();
if(openPopup===id){openPopup=null;return;}
var popup=document.createElement('div');
popup.id=id;popup.className='ct-popup';
popup.innerHTML=contentHTML;
popup.style.visibility='hidden';
document.body.appendChild(popup);
ctPlace(popup,anchorBtn.getBoundingClientRect());
popup.style.visibility='';
requestAnimationFrame(function(){popup.style.opacity='1';popup.style.transform='translateY(0)';});
openPopup=id;
attachPopupHandlers(popup);
}

// ── Popup handlers ────────────────────────────────────────────────────────────
function attachPopupHandlers(popup){
var ms=popup.querySelector('.ct-method-select');
if(ms)ms.addEventListener('change',function(){updateMethod(this.getAttribute('data-line'),this.value);});
popup.querySelectorAll('.ct-ticket-item').forEach(function(btn){
btn.addEventListener('click',function(e){
e.stopPropagation();
executeViewEticket(this.getAttribute('data-ticket-no'),this.getAttribute('data-type'));
closeAllPopups();
});
});
popup.querySelectorAll('[data-action]').forEach(function(btn){
btn.addEventListener('click',function(e){
e.preventDefault();e.stopPropagation();
var overrideTicket=this.getAttribute('data-ticket-no');
if(overrideTicket&&this.getAttribute('data-action')==='openTicketRegister'){
cachedTicketContext={ticketNo:overrideTicket,pnr:cachedPNR,traveler:cachedTraveler};
}
handleAction(this.getAttribute('data-action'),this);
});
});
}

// ── Central action handler ────────────────────────────────────────────────────
function handleAction(action,el){
switch(action){
case 'copyPNR':
if(currentBookingInfo.pnr&&currentBookingInfo.pnr.length===6){
navigator.clipboard.writeText(currentBookingInfo.pnr);
el?flashCopied(el):showToast('✓ PNR copied');}
break;
case 'copyLuminaId':
if(currentBookingInfo.luminaId){
navigator.clipboard.writeText(currentBookingInfo.luminaId);
el?flashCopied(el):showToast('✓ Lumina ID copied');}
break;
case 'copyBookingInfo':
copyBookingInfoRich().then(function(){showToast('✓ Booking info copied');});break;
case 'copyEmailSubject':
var esParts=[];
var esLumina=currentBookingInfo.luminaId;
var esPNR=currentBookingInfo.pnr&&currentBookingInfo.pnr.length===6?currentBookingInfo.pnr:(cachedPNR||'');
var esTraveller=currentBookingInfo.traveller||cachedTraveler||'';
var esCore='';
if(esLumina||esPNR){
esCore='CT Booking';
if(esLumina)esCore+=' '+esLumina;
if(esPNR)esCore+=' / '+esPNR;
if(esTraveller)esCore+=' - '+esTraveller;
}
if(esCore){
navigator.clipboard.writeText(esCore);
el?flashCopied(el):showToast('✓ Email subject copied');
}
break;
case 'copyName':
var rn=currentBookingInfo.traveller||cachedTraveler||'';
if(rn){navigator.clipboard.writeText(rn);el?flashCopied(el):showToast('✓ Name copied');}break;
case 'copyMobile':
if(currentBookingInfo.phone){navigator.clipboard.writeText(currentBookingInfo.phone);el?flashCopied(el):showToast('✓ Mobile copied');}break;
case 'copyEmail':
if(currentBookingInfo.email){navigator.clipboard.writeText(currentBookingInfo.email);el?flashCopied(el):showToast('✓ Email copied');}break;
    case 'emailTraveller':
var etTo=currentBookingInfo.email||'';
if(!etTo){showToast('⚠️ No email in PNR');break;}
var etPNR=currentBookingInfo.pnr&&currentBookingInfo.pnr.length===6?currentBookingInfo.pnr:(cachedPNR||'');
var etLum=currentBookingInfo.luminaId||'';
var etTrav=currentBookingInfo.traveller||cachedTraveler||'';
var etSubj='CT Booking'+(etLum?' '+etLum:'')+(etPNR?' / '+etPNR:'')+(etTrav?' - '+etTrav:'');
var etFirst=(currentBookingInfo.firstname||'').replace(/\s+(MR|MRS|MS|MISS|MSTR|DR|CAPT|PROF|REV)$/i,'').toLowerCase().replace(/\b\w/g,function(c){return c.toUpperCase();});
var etRows=[];
if(etPNR)etRows.push('GDS Reference: '+etPNR);
if(etLum)etRows.push('CT Booking Number: '+etLum);
if(etTrav)etRows.push('Traveller: '+etTrav);
var etBody='Hi '+(etFirst||'there')+',\n\nRegarding your Corporate Traveller booking:\n\n'+etRows.join('\n');
window.open('mailto:'+etTo+'?subject='+encodeURIComponent(etSubj)+'&body='+encodeURIComponent(etBody),'_blank');
closeAllPopups();
break;
case 'copyAllContact':
copyContactDetailsRich().then(function(){showToast('✓ Contact copied');closeAllPopups();});break;
case 'toggleNotes':
if(currentBookingInfo.notes&&currentBookingInfo.notes.length){notesExpanded=!notesExpanded;updateAll();}break;
case 'copyTicketNo':
var tkt=currentBookingInfo.ticketInfo.ticketNo||(cachedTicketContext&&cachedTicketContext.ticketNo)||'';
if(tkt){navigator.clipboard.writeText(tkt);el?flashCopied(el):showToast('✓ Ticket No copied');}break;
case 'copyTicketName':
var tnm=currentBookingInfo.ticketInfo.paxName||(cachedTicketContext&&cachedTicketContext.traveler)||cachedTraveler||'';
if(tnm){navigator.clipboard.writeText(tnm);el?flashCopied(el):showToast('✓ Name copied');}break;
case 'copyTicketPNR':
var tpnr=currentBookingInfo.ticketInfo.pnr||(cachedTicketContext&&cachedTicketContext.pnr)||cachedPNR||'';
if(tpnr){navigator.clipboard.writeText(tpnr);el?flashCopied(el):showToast('✓ PNR copied');}break;
case 'copyAllTicket':
copyAllTicketInfo().then(function(){showToast('✓ Ticket details copied');});break;
case 'refundTicket':
copyRefundData();closeAllPopups();break;
case 'backToList':
cameFromTicketList=false;cachedTicketContext=null;currentTicketView='list';
updateAll();
setTimeout(function(){var b=document.getElementById('ctBtnTicket');if(b)showPopup('ctTicketPanel',buildTicketPanelHTML(currentBookingInfo),b);},80);
break;
case 'viewSerko':
var sm=currentBookingInfo.isData?(currentBookingInfo.serkoQuote?[0,currentBookingInfo.serkoQuote]:null):document.body.innerText.match(/Q¥QUOTE NUMBER\s*-\s*(\d+)/);
if(sm&&sm[1])window.open('https://serko.corporatetraveller.com.au/Web/Booking/Detail/'+sm[1],'_blank');
else alert('Quote number not found!');break;
case 'masquerade':
var ym=currentBookingInfo.isData?(currentBookingInfo.u62?[0,currentBookingInfo.u62]:null):document.body.innerText.match(/U62-([A-F0-9-]+)/i);
if(ym&&ym[1])window.open('https://agentport.fcm.travel/SamlService/AgentToClientSsoTraveler/'+ym[1],'_blank');
else alert('YourCT profile not found.');break;
case 'viewAgentportProfile':
var apm=currentBookingInfo.isData?(currentBookingInfo.u62?[0,currentBookingInfo.u62]:null):document.body.innerText.match(/U62-([A-F0-9-]+)/i);
if(apm&&apm[1])window.open('https://agentport.fcm.travel/Traveler/Edit/'+apm[1],'_blank');
else alert('Agentport profile ID (U62) not found in PNR.');break;
case 'viewAgentportCompany':
var acm=currentBookingInfo.isData?(currentBookingInfo.u64?[0,currentBookingInfo.u64]:null):document.body.innerText.match(/U64-([A-F0-9-]+)/i);
if(acm&&acm[1])window.open('https://agentport.fcm.travel/ClientCenter/ProfileOverview/'+acm[1],'_blank');
else alert('Agentport company ID (U64) not found in PNR.');break;
case 'updateTTL':
executeSabreCommand('7TAW'+todayDDMON()+'/',null);showToast('✓ TTL command sent');closeAllPopups();break;
case 'queueSerko':
executeSabreCommand('QP/90/1',null);showToast('✓ Queue command sent');closeAllPopups();break;
case 'missedTTL':
executeMissedTTL();break;
case 'saveLuminaItinerary':
closeAllPopups();
var bid=currentBookingInfo.luminaId;
var pid=currentBookingInfo.profileId;
if(!bid||!pid){showToast('⚠️ N/A - manual print required');break;}
window.open('https://corp-portal.au.fcl.internal/portal/generateItinerary.srvlt?id='+bid+'&type=.PDF&preview=false&airFareDisplay=false&costingsDisplayFlag=false&feesDisplayFlag=false&hideOtherCostings=true&createIndividualItinerary=false&profileUnique='+pid,'_blank');
break;
case 'copyToJQ':
var raw=currentBookingInfo.traveller||cachedTraveler||'';
var jqM=raw.match(/^([^\/]+)\/(.+)\s+(MR|MRS|MS|MISS|DR|CAPT|PROF|REV)$/i);
if(!jqM){showToast('⚠️ Could not parse name/title from PNR');break;}
var jqSurname=jqM[1].trim();
var jqFirst=jqM[2].trim();
var jqTitle=jqM[3].toUpperCase();
var jqPhone=currentBookingInfo.phone||'';
var jqPhoneClean=jqPhone.replace(/\D/g,'').slice(-9);
var jqEmail=currentBookingInfo.email||'';
var jqPayload='##JQ_FILL##\nTITLE:'+jqTitle+'\nFIRST:'+jqFirst+'\nSURNAME:'+jqSurname+'\nEMAIL:'+jqEmail+'\nPHONE:'+jqPhoneClean;
navigator.clipboard.writeText(jqPayload).then(function(){closeAllPopups();showStickyToast('✓ Copied for JQ Portal','Click the Sabre Shortcuts bookmarklet again on the Jetstar Agent Hub page where you normally would enter traveller\'s details. A \'Paste\' button will appear. Click that, and it will all pre-fill out.');});
break;
case 'osiChip':
var osiCompany=(currentBookingInfo.company||'').trim();
if(!osiCompany){showToast('⚠️ No company code found');break;}
var osiCmd=(el?el.getAttribute('data-cmd'):'N*')||'N*';
executeSabreCommand(osiCmd+osiCompany,null);
break;
    case 'changeLuminaBooking':
    var ccBar2=document.getElementById('ctCostCentreBar');if(ccBar2)ccBar2.remove();
  var lbMatch=currentBookingInfo.isData?(currentBookingInfo.luminaLine?[0,String(currentBookingInfo.luminaLine),currentBookingInfo.luminaId]:null):document.body.innerText.match(/(\d+)\.\s*L¥LUMINA ID-(\d+)/);
  var lbLine=lbMatch?lbMatch[1]:'';
  var lbCurrent=lbMatch?lbMatch[2].trim():'';
  var lbExisting=document.getElementById('ctLuminaBookingBar');
  if(lbExisting){lbExisting.remove();break;}
  var lbTb=document.getElementById('ctToolbar');
  if(!lbTb)break;
  var lbBar=document.createElement('div');
  lbBar.id='ctLuminaBookingBar';
  var lbRect=lbTb.getBoundingClientRect();
  lbBar.style.cssText='position:fixed;z-index:1000005;'
    +'right:'+(window.innerWidth-lbRect.right)+'px;'
    +'bottom:'+(window.innerHeight-lbRect.top+8)+'px;'
    +'background:white;border:1.5px solid #e3eaeb;border-radius:10px;'
    +'box-shadow:0 4px 20px rgba(0,0,0,0.18);'
    +'padding:10px 12px;font-family:Aptos,Arial,sans-serif;width:300px;'
    +'animation:ctPopIn 0.2s ease-out;';
  lbBar.innerHTML='<div style="font-size:9px;font-weight:700;color:#00434e;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:6px;">🔢 CHANGE LUMINA BOOKING'+(lbLine?' — Line '+lbLine:'')+'</div>'
    +'<input id="ctLBInput" type="text" value="'+lbCurrent+'" placeholder="Lumina Booking ID" '
    +'style="width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #e3eaeb;border-radius:5px;'
    +'font-size:11px;font-family:Aptos,Arial,sans-serif;margin-bottom:7px;outline:none;" />'
    +'<div style="display:flex;gap:6px;">'
    +'<button id="ctLBSubmit" style="flex:1;background:#ff2e5f;color:white;border:none;border-radius:5px;'
    +'padding:6px;font-size:11px;font-weight:700;cursor:pointer;font-family:Aptos,Arial,sans-serif;">Submit</button>'
    +'<button id="ctLBCancel" style="background:#f5f5f5;color:#555;border:1px solid #ddd;border-radius:5px;'
    +'padding:6px 10px;font-size:11px;cursor:pointer;font-family:Aptos,Arial,sans-serif;">Cancel</button>'
    +'</div>'
    +(!lbMatch?'<div style="font-size:9px;color:#e65100;margin-top:6px;">⚠️ No existing Lumina ID line found — will add as new remark</div>':'');
  document.body.appendChild(lbBar);ctPlace(lbBar,lbTb.getBoundingClientRect());
  var lbInput=document.getElementById('ctLBInput');
  lbInput.focus();lbInput.select();
  document.getElementById('ctLBCancel').addEventListener('click',function(){lbBar.remove();});
  document.getElementById('ctLBSubmit').addEventListener('click',function(){
    var newVal=document.getElementById('ctLBInput').value.trim();
    if(!newVal){showToast('⚠️ Lumina ID cannot be empty');return;}
    var cmd=lbLine?('5'+lbLine+'¤L¥LUMINA ID-'+newVal):('5L¥LUMINA ID-'+newVal);
    executeSabreCommand(cmd,null,function(){showToast('✅ Lumina ID updated — save PNR');});
    lbBar.remove();
  });
  lbInput.addEventListener('keydown',function(e){
    if(e.key==='Enter')document.getElementById('ctLBSubmit').click();
    if(e.key==='Escape')lbBar.remove();
  });
  break;
case 'changeCostCentre':
    var lbBar2=document.getElementById('ctLuminaBookingBar');if(lbBar2)lbBar2.remove();
var ccMatch=currentBookingInfo.isData?(currentBookingInfo.ccLine?[0,String(currentBookingInfo.ccLine),currentBookingInfo.ccValue]:null):document.body.innerText.match(/(\d+)\.\s*L¥CC-(?!NAME|CARD|FOP)([^\n]+)/);
    var ccLine=ccMatch?ccMatch[1]:'';
  var ccCurrent=ccMatch?ccMatch[2].trim():'';
  var ccExisting=document.getElementById('ctCostCentreBar');
  if(ccExisting){ccExisting.remove();break;}
  var tb=document.getElementById('ctToolbar');
  if(!tb)break;
  var ccBar=document.createElement('div');
  ccBar.id='ctCostCentreBar';
  var tbRect=tb.getBoundingClientRect();
  ccBar.style.cssText='position:fixed;z-index:1000005;'
    +'right:'+(window.innerWidth-tbRect.right)+'px;'
    +'bottom:'+(window.innerHeight-tbRect.top+8)+'px;'
    +'background:white;border:1.5px solid #e3eaeb;border-radius:10px;'
    +'box-shadow:0 4px 20px rgba(0,0,0,0.18);'
    +'padding:10px 12px;font-family:Aptos,Arial,sans-serif;width:300px;'
    +'animation:ctPopIn 0.2s ease-out;';
  ccBar.innerHTML='<div style="font-size:9px;font-weight:700;color:#00434e;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:6px;">💼 CHANGE COST CENTRE'+(ccLine?' — Line '+ccLine:'')+'</div>'
    +'<input id="ctCCInput" type="text" value="'+ccCurrent+'" placeholder="NAME/NAME/NAME" '
    +'style="width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #e3eaeb;border-radius:5px;'
    +'font-size:11px;font-family:Aptos,Arial,sans-serif;margin-bottom:7px;outline:none;" />'
    +'<div style="display:flex;gap:6px;">'
    +'<button id="ctCCSubmit" style="flex:1;background:#ff2e5f;color:white;border:none;border-radius:5px;'
    +'padding:6px;font-size:11px;font-weight:700;cursor:pointer;font-family:Aptos,Arial,sans-serif;">Submit</button>'
    +'<button id="ctCCCancel" style="background:#f5f5f5;color:#555;border:1px solid #ddd;border-radius:5px;'
    +'padding:6px 10px;font-size:11px;cursor:pointer;font-family:Aptos,Arial,sans-serif;">Cancel</button>'
    +'</div>'
    +(!ccMatch?'<div style="font-size:9px;color:#e65100;margin-top:6px;">⚠️ No existing CC line found — will add as new remark</div>':'');
  document.body.appendChild(ccBar);ctPlace(ccBar,tb.getBoundingClientRect());
  var ccInput=document.getElementById('ctCCInput');
  ccInput.focus();ccInput.select();
  document.getElementById('ctCCCancel').addEventListener('click',function(){ccBar.remove();});
  document.getElementById('ctCCSubmit').addEventListener('click',function(){
    var newVal=document.getElementById('ctCCInput').value.trim();
    if(!newVal){showToast('⚠️ Cost centre cannot be empty');return;}
    var cmd=ccLine?('5'+ccLine+'¤L¥CC-'+newVal):('5L¥CC-'+newVal);
    executeSabreCommand(cmd,null,function(){showToast('✅ Cost centre updated — save PNR');});
    ccBar.remove();
  });
  ccInput.addEventListener('keydown',function(e){
    if(e.key==='Enter')document.getElementById('ctCCSubmit').click();
    if(e.key==='Escape')ccBar.remove();
  });
  break;

case 'openTicketRegister':
  var regRaw=(currentBookingInfo.ticketInfo.ticketNo
    ||(cachedTicketContext&&cachedTicketContext.ticketNo)
    ||'').replace(/-.*$/,'').replace(/\s/g,'');
  if(!regRaw||regRaw.length<4){showToast('⚠️ No ticket number found');break;}
  var regDesig=regRaw.slice(0,3);
  var regNum=regRaw.slice(3);
  var regUrl='https://corp-portal.au.fcl.internal/portal/portal/ticketRegister.srvlt'
    +'?action=edit&editTicketNumber='+regNum
    +'&editTicketDesignator='+regDesig
    +'&editTicketType=ETK';
  window.open(regUrl,'_blank','width=1200,height=800,scrollbars=yes,resizable=yes');
  closeAllPopups();
  break;
case 'tnwPassives':
  closeAllPopups();
  var s1=document.createElement('script');
  s1.src='https://cdn.jsdelivr.net/gh/jordan-mcguire/CT-Sabre-Shortcuts@main/hotel-data-2.js?v='+Date.now();
  s1.onload=function(){
    var s2=document.createElement('script');
    s2.src='https://cdn.jsdelivr.net/gh/jordan-mcguire/CT-Sabre-Shortcuts@main/hotel-generator.js?v='+Date.now();
    document.body.appendChild(s2);
  };
  document.body.appendChild(s1);
  break;
case 'groupHotelBooking':
  closeAllPopups();
  var sGH=document.createElement('script');
  sGH.src='https://cdn.jsdelivr.net/gh/jordan-mcguire/CT-Sabre-Shortcuts@main/group-hotel-generator.js?v='+Date.now();
  document.body.appendChild(sGH);
  break;
case 'ndcChangeQuote':
  closeAllPopups();ctOpenNdcQuote();
  break;
case 'quoteSchedules':
  closeAllPopups();ctOpenQuoteSchedules();
  break;
}
}

// ── Keyboard listener ─────────────────────────────────────────────────────────
// Works while Sabre command line is focused; also listens on top document (iframe focus fix)
function ctKeyHandler(e){
if(!e.altKey)return;
if(!document.getElementById('ctToolbar')&&!document.getElementById('ctToolbarIcon'))return;
var t=e.target;
if(t&&t.matches&&t.matches('input,textarea,select')&&!t.matches('input.command-line-input'))return;
SHORTCUTS.forEach(function(s){
if(e.code==='Key'+s[0]){e.preventDefault();e.stopPropagation();handleAction(s[3],null);}
});
}
if(window.__ctKeyHandler){
document.removeEventListener('keydown',window.__ctKeyHandler,true);
try{window.top.document.removeEventListener('keydown',window.__ctKeyHandler,true);}catch(_){}
}
window.__ctKeyHandler=ctKeyHandler;
document.addEventListener('keydown',ctKeyHandler,true);
try{if(window.top!==window)window.top.document.addEventListener('keydown',ctKeyHandler,true);}catch(_){}

// ── Update all ────────────────────────────────────────────────────────────────
function updateAll(){
var tb=document.getElementById('ctToolbar');
if(tb){tb.innerHTML=buildToolbarHTML(currentBookingInfo);attachToolbarHandlers();}
syncNotesBanner(currentBookingInfo);
syncNonGdsBadge(currentBookingInfo);
}

// ── Collapse / expand ─────────────────────────────────────────────────────────
function collapseToolbar(){
isCollapsed=true;
closeAllPopups();
var banner=document.getElementById('ctNotesBanner');if(banner)banner.remove();
var tb=document.getElementById('ctToolbar');
if(tb){
var tcs=window.getComputedStyle(tb);ctSavePos(parseInt(tcs.right)||20,parseInt(tcs.bottom)||20);
tb.style.opacity='0';tb.style.transform='scale(0.85) translateY(4px)';
setTimeout(function(){tb.remove();createCollapsedPill();},180);
}
}

function createCollapsedPill(){
var info=currentBookingInfo;
var hasNotes=info.notes&&info.notes.length>0;
var borderColor=approvalBorderColor(info.approved);

var icon=document.createElement('div');
icon.id='ctToolbarIcon';
icon.title='CT Sabre Shortcuts — click to expand';
icon.innerHTML=
'<div class="ct-collapsed-bubble" style="border:3px solid '+borderColor+';">'
+'<span class="ct-collapsed-plane">✈</span>'
+(hasNotes?'<span class="ct-collapsed-notes-dot">'+info.notes.length+'</span>':'')
+'</div>';
icon.addEventListener('click',expandToolbar);
ctApplyPos(icon);
document.body.appendChild(icon);
}

function expandToolbar(){
isCollapsed=false;
var icon=document.getElementById('ctToolbarIcon');if(icon)icon.remove();
var tb=document.createElement('div');
tb.id='ctToolbar';
tb.innerHTML=buildToolbarHTML(currentBookingInfo);
ctApplyPos(tb);
document.body.appendChild(tb);
attachToolbarHandlers();
syncNotesBanner(currentBookingInfo);
syncNonGdsBadge(currentBookingInfo);
}

// ── Toolbar handlers + drag ───────────────────────────────────────────────────
function attachToolbarHandlers(){
var tb=document.getElementById('ctToolbar');if(!tb)return;

function btn(id,popupId,buildFn){
var el=document.getElementById(id);
if(el)el.addEventListener('click',function(e){
e.stopPropagation();showPopup(popupId,buildFn(currentBookingInfo),this);
});
}
btn('ctBtnCopy','ctCopyPopup',buildCopyPopupHTML);
btn('ctBtnView','ctViewPopup',buildViewPopupHTML);
btn('ctBtnActions','ctActionsPopup',buildActionsPopupHTML);
btn('ctBtnTicket','ctTicketPanel',buildTicketPanelHTML);

tb.querySelectorAll('.ct-deal').forEach(function(chip){
chip.addEventListener('click',function(e){e.stopPropagation();handleAction('osiChip',this);});
});
var nr=document.getElementById('ctNotesRow');
if(nr)nr.addEventListener('click',function(e){e.stopPropagation();handleAction('toggleNotes',null);});

var bs=document.getElementById('ctBtnShortcuts');
if(bs)bs.addEventListener('click',function(e){
e.stopPropagation();showPopup('ctShortcutsPopup',buildShortcutsPopupHTML(),this);
});
var bc=document.getElementById('ctBtnCollapse');
if(bc)bc.addEventListener('click',function(e){e.stopPropagation();collapseToolbar();});

// Drag from the info strip (document listeners are registered once, see ctBindDrag)
var nameArea=tb.querySelector('.ct-name-area');
if(nameArea)nameArea.addEventListener('mousedown',function(e){
if(e.target.closest('.ct-deal'))return;
var cs=window.getComputedStyle(tb);
window.__ctDragS={x:e.clientX,y:e.clientY,r:parseInt(cs.right)||20,b:parseInt(cs.bottom)||20};
e.preventDefault();
});
}

// ── Drag + remembered position ────────────────────────────────────────────────
function ctSavePos(r,b){try{localStorage.setItem('ctToolbarPos',JSON.stringify({r:r,b:b}));}catch(e){}}
function ctApplyPos(el){
var p=null;try{p=JSON.parse(localStorage.getItem('ctToolbarPos')||'null');}catch(e){}
if(!p||typeof p.r!=='number')return false;
var r=Math.max(0,Math.min(p.r,window.innerWidth-80)),b=Math.max(0,Math.min(p.b,window.innerHeight-60));
el.style.right=r+'px';el.style.bottom=b+'px';return true;
}
(function ctBindDrag(){
if(window.__ctDragMove)document.removeEventListener('mousemove',window.__ctDragMove);
if(window.__ctDragUp)document.removeEventListener('mouseup',window.__ctDragUp);
window.__ctDragS=null;
window.__ctDragMove=function(e){
var d=window.__ctDragS;if(!d)return;
var tb=document.getElementById('ctToolbar');if(!tb)return;
tb.style.right=(d.r-(e.clientX-d.x))+'px';tb.style.bottom=(d.b-(e.clientY-d.y))+'px';
};
window.__ctDragUp=function(){
if(!window.__ctDragS)return;window.__ctDragS=null;
var tb=document.getElementById('ctToolbar');if(tb){var cs=window.getComputedStyle(tb);ctSavePos(parseInt(cs.right)||20,parseInt(cs.bottom)||20);}
};
document.addEventListener('mousemove',window.__ctDragMove);
document.addEventListener('mouseup',window.__ctDragUp);
})();

// ── Ticket commands ───────────────────────────────────────────────────────────
function executeViewEticket(ticketNo,ticketType){
cachedTicketContext={ticketNo:ticketNo,pnr:cachedPNR,traveler:cachedTraveler,type:ticketType};
if(ticketsInView.length>1)cameFromTicketList=true;
if(ticketType==='ndc'||ticketType==='ndc-emd'){
var ndcT=ctFindTicket(ticketNo);
currentBookingInfo.ticketInfo={ticketNo:ndcT?ndcT.ticketNo:ticketNo,paxName:(ndcT&&ndcT.paxName)||currentBookingInfo.traveller||'',pnr:currentBookingInfo.pnr||''};
currentTicketView='eticket';
updateAll();
setTimeout(function(){
var btn=document.getElementById('ctBtnTicket');
if(btn)showPopup('ctTicketPanel',buildTicketPanelHTML(currentBookingInfo),btn);
},80);
return;
}
executeSabreCommand((ticketType==='emd'?'WEMD*T':'WETR*T')+ticketNo.replace(/[\/-].*$/,''),'eticket');
}

function updateMethod(lineNumber,newMethod){
var ci=document.querySelector('input.command-line-input[name="cmdln"]');
var sb=document.querySelector('button.send-button');
if(!ci||!sb){alert('Could not find command input');return;}
ci.value='5'+lineNumber+'¤L¥METHOD-'+newMethod;ci.focus();
ci.dispatchEvent(new Event('input',{bubbles:true}));
setTimeout(function(){sb.click();setTimeout(function(){showToast('✅ Method updated — save PNR');},600);},100);
}

function showSavePNRMessage(msg){
var m=document.createElement('div');m.className='save-pnr-message';
m.textContent=msg||'⚠️ Please save your PNR';
document.body.appendChild(m);setTimeout(function(){m.remove();},4000);
}

// ── Observer + heartbeat ──────────────────────────────────────────────────────
// Dual approach: MutationObserver on the best available target, PLUS a
// polling heartbeat every 500ms as a guaranteed fallback.
// This ensures ticket list / e-ticket views are always caught regardless of
// how Sabre updates the DOM.

function handleViewChange(ni){
if(ni.pnr&&ni.pnr.length===6)cachedPNR=ni.pnr;
if(ni.traveller&&ni.traveller.trim()!=='')cachedTraveler=ni.traveller;
var nv=ni.hasEticket?'eticket':(ni.tickets.length>0?'list':'default');
var pnrChanged=ni.pnr&&ni.pnr!==lastKnownPNR;
var viewChanged=nv!==currentTicketView;

if(pnrChanged){
lastKnownPNR=ni.pnr;currentBookingInfo=ni;currentTicketView=nv;
cameFromTicketList=false;cachedTicketContext=null;notesExpanded=false;
cachedTraveler='';cachedPNR='';
closeAllPopups();updateAll();
}else if(viewChanged){
currentBookingInfo=ni;currentTicketView=nv;updateAll();
}else{
currentBookingInfo=ni;syncNotesBanner(ni);syncNonGdsBadge(ni);
}

// Auto-open ticket panel whenever we land on list or eticket view
if((pnrChanged||viewChanged)&&(nv==='list'||nv==='eticket')){
setTimeout(function(){
var btn=document.getElementById('ctBtnTicket');
if(btn&&openPopup!=='ctTicketPanel'){
showPopup('ctTicketPanel',buildTicketPanelHTML(currentBookingInfo),btn);
}
},120);
}
}

// Expose state + trigger on window so heartbeat closure is unambiguous
window.__ctState={
get currentTicketView(){return currentTicketView;},
set currentTicketView(v){currentTicketView=v;},
get lastKnownPNR(){return lastKnownPNR;},
get pendingCommandPoll(){return pendingCommandPoll;}
};
window.__ctTrigger=function(){
if(window.__ctFlowSeen)return {};
var obsEl=document.querySelector('.dn-response-line:last-of-type .dn-line-group')||document.querySelector('.dn-line-group');
var quickSnap=obsEl?obsEl.textContent.slice(0,120):'';
if(quickSnap&&quickSnap===window.__ctLastSnap&&currentTicketView===window.__ctLastView){return{};}
window.__ctLastSnap=quickSnap;window.__ctLastView=currentTicketView;
var ni=extractBookingInfo();
var nv=ni.hasEticket?'eticket':(ni.tickets.length>0?'list':'default');
var pnrChanged=ni.pnr&&ni.pnr!==lastKnownPNR;
var viewChanged=nv!==currentTicketView;
// Soft reset: detect exit from booking (IGD/I response wipes PNR)
var exitDetected=!ni.pnr&&lastKnownPNR&&/^\s*(IGD|I\s*)\s*$/m.test(quickSnap);
var domDesynced=(currentTicketView==='list'||currentTicketView==='eticket')
&&!document.getElementById('ctBtnTicket');
if(exitDetected){
lastKnownPNR='';currentBookingInfo=ni;currentTicketView='default';
cameFromTicketList=false;cachedTicketContext=null;notesExpanded=false;
closeAllPopups();updateAll();
}else if(pnrChanged||viewChanged||domDesynced)handleViewChange(ni);
return {nv:nv,currentTicketView:currentTicketView,pnrChanged:pnrChanged,viewChanged:viewChanged,domDesynced:domDesynced};
};

// Clear any previously registered heartbeat/observer from earlier bookmarklet runs
if(window.__ctHeartbeat)clearInterval(window.__ctHeartbeat);
if(window.__ctObserver)window.__ctObserver.disconnect();

// Observer — pinned to window
var observerDebounce=null;
window.__ctObserver=new MutationObserver(function(){
if(pendingCommandPoll)return;
if(observerDebounce)clearTimeout(observerDebounce);
observerDebounce=setTimeout(function(){
observerDebounce=null;
if(!document.getElementById('ctToolbar')&&!document.getElementById('ctToolbarIcon'))return;
window.__ctTrigger();
},300);
});
var obsTarget=document.querySelector('.area-out')||document.body;
window.__ctObserver.observe(obsTarget,{childList:true,subtree:true,characterData:true});

// Heartbeat — calls window.__ctTrigger so closure ambiguity is impossible
window.__ctHeartbeat=setInterval(function(){
if(!document.getElementById('ctToolbar')&&!document.getElementById('ctToolbarIcon'))return;
if(window.__ctState.pendingCommandPoll)return;
window.__ctTrigger();
},300);

document.addEventListener('click',function(e){
var tb=document.getElementById('ctToolbar');
var ccBar=document.getElementById('ctCostCentreBar');
if(ccBar&&!ccBar.contains(e.target)&&(!tb||!tb.contains(e.target)))ccBar.remove();
var lbBar=document.getElementById('ctLuminaBookingBar');
if(lbBar&&!lbBar.contains(e.target)&&(!tb||!tb.contains(e.target)))lbBar.remove();
if(!openPopup)return;
var popup=document.getElementById(openPopup);
if(popup&&!popup.contains(e.target)&&(!tb||!tb.contains(e.target)))closeAllPopups();
},{capture:true});

// ── Clipboard ─────────────────────────────────────────────────────────────────
async function writeRichClipboard(h,p){
try{
await navigator.clipboard.write([new ClipboardItem({
'text/html':new Blob([h],{type:'text/html'}),
'text/plain':new Blob([p.trim()],{type:'text/plain'})
})]);
}catch(err){
var t=document.createElement('textarea');t.value=p.trim();
document.body.appendChild(t);t.select();document.execCommand('copy');document.body.removeChild(t);
}
}

function buildEmailTable(title,rows){
var rh=rows.map(function(r,i){
return '<tr style="background:'+(i%2===0?'white':'#fafafa')+';">'
+'<td style="padding:5px 12px;color:#888;font-size:11px;white-space:nowrap;border-right:1px solid #f0f0f0;">'+r[0]+'</td>'
+'<td style="padding:5px 12px;font-size:11px;color:#222;'+(r[2]?'font-family:monospace;':'')+'">'+r[1]+'</td>'
+'</tr>';
}).join('');
return '<table style="border-collapse:collapse;border:1px solid #e0e0e0;font-family:Arial,sans-serif;min-width:280px;">'
+'<thead><tr><td colspan="2" style="background:#ff2e5f;color:white;font-weight:700;font-size:11px;padding:8px 12px;letter-spacing:0.5px;">'+title+'</td></tr></thead>'
+'<tbody>'+rh+'</tbody></table>';
}

async function copyBookingInfoRich(){
var pnr=currentBookingInfo.pnr&&currentBookingInfo.pnr.length===6?currentBookingInfo.pnr:'';
var traveller=currentBookingInfo.traveller||cachedTraveler||'';
var rows=[];
if(pnr)rows.push(['GDS Reference',pnr,true]);
if(currentBookingInfo.luminaId)rows.push(['CT Booking Number',currentBookingInfo.luminaId,true]);
if(traveller)rows.push(['Traveller',traveller,false]);
if(!rows.length)return;
await writeRichClipboard(buildEmailTable('BOOKING REFERENCE',rows),rows.map(function(r){return r[0]+': '+r[1];}).join('\n'));
}

async function copyContactDetailsRich(){
var fullName=currentBookingInfo.traveller||cachedTraveler||'Not Found';
var rows=[['Name',fullName,false],['Mobile',currentBookingInfo.phone||'Not Found',false],['Email',currentBookingInfo.email||'Not Found',false]];
await writeRichClipboard(buildEmailTable('PASSENGER CONTACT',rows),rows.map(function(r){return r[0]+': '+r[1];}).join('\n'));
}

async function copyAllTicketInfo(){
var dt,dn,dp;
if(currentBookingInfo.ticketInfo.ticketNo){dt=currentBookingInfo.ticketInfo.ticketNo;dn=currentBookingInfo.ticketInfo.paxName;dp=currentBookingInfo.ticketInfo.pnr;}
else if(cachedTicketContext){dt=cachedTicketContext.ticketNo;dn=cachedTicketContext.traveler;dp=cachedTicketContext.pnr;}
else{dt='Not Found';dn=cachedTraveler||'Not Found';dp=cachedPNR||'TBA';}
var rows=[['Ticket No',dt,true],['Passenger',dn,false],['PNR',dp,true]];
await writeRichClipboard(buildEmailTable('TICKET DETAILS',rows),rows.map(function(r){return r[0]+': '+r[1];}).join('\n'));
}

async function copyRefundData(){
var dt,dn,dp;
if(currentBookingInfo.ticketInfo.ticketNo){dt=currentBookingInfo.ticketInfo.ticketNo;dn=currentBookingInfo.ticketInfo.paxName;dp=currentBookingInfo.ticketInfo.pnr;}
else if(cachedTicketContext){dt=cachedTicketContext.ticketNo;dn=cachedTicketContext.traveler;dp=cachedTicketContext.pnr;}
else{dt='Not Found';dn=cachedTraveler||'Not Found';dp=cachedPNR||'TBA';}
try{
await navigator.clipboard.writeText('##SABRE_REFUND##\nTICKET: '+dt+'\nNAME: '+dn+'\nPNR: '+dp+'\n');
window.open('https://auoasisservices.au.fcl.internal/OasisWeb/RefundApplication/Create','_blank');
showStickyToast('✓ Refund details copied','Click the Sabre Shortcuts bookmarklet again on the Ticket refund page, and a \'Paste from Sabre\' button will appear for you.');
}catch(err){alert('Could not copy refund data to clipboard');}
}

// ── Styles (CT brand: deep teal #00434e, melon accent #ff2e5f, soft neutrals) ─
var oldStyle=document.getElementById('ctMainStyle');if(oldStyle)oldStyle.remove();
var style=document.createElement('style');style.id='ctMainStyle';
style.textContent=
'#ctToolbar{position:fixed;bottom:20px;right:20px;z-index:999999;font-family:Aptos,"Segoe UI",Arial,sans-serif;'
+'transition:opacity 0.18s,transform 0.18s;animation:ctPopIn 0.2s ease-out;}'
+'@keyframes ctPopIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}'
+'#ctToolbarInner{display:flex;flex-direction:column;width:340px;background:#fff;border-radius:12px;'
+'box-shadow:0 12px 34px rgba(0,67,78,0.30),0 3px 8px rgba(0,0,0,0.14);border:1px solid #e3eaeb;overflow:hidden;}'
// Buttons row
+'.ct-btn-group{display:flex;align-items:center;gap:2px;padding:5px;}'
+'.ct-tb-btn{flex:1;border:none;background:transparent;cursor:pointer;font-family:inherit;font-size:11px;font-weight:600;color:#00434e;'
+'padding:7px 6px;border-radius:8px;display:flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;position:relative;'
+'transition:background 0.15s,color 0.15s;}'
+'.ct-tb-btn:hover{background:#eef5f6;}'
+'.ct-btn-ticket{background:#fff1f4;color:#d81b4a;}.ct-btn-ticket:hover{background:#ffe3ea;}'
+'.ct-btn-shortcuts,.ct-btn-collapse{flex:0 0 auto;color:#8aa3a7;font-size:13px;padding:7px 8px;}'
+'.ct-btn-collapse{font-size:16px;}'
// Info strip (drag handle)
+'.ct-name-area{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#f2f7f8;border-top:1px solid #e3eaeb;cursor:move;user-select:none;min-width:0;}'
+'.ct-name-block{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;}'
+'.ct-company{align-self:flex-start;max-width:100%;box-sizing:border-box;font-family:Raleway,Arial,sans-serif;font-size:10.5px;font-weight:600;letter-spacing:1.05px;text-transform:uppercase;line-height:12px;'+'color:#fff;background:#ff2e5f;border:1px solid #ff2e5f;border-radius:24px;padding:3px 10px;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
+'.ct-traveller{font-size:12px;font-weight:700;color:#00434e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
+'.ct-dim{color:#8aa3a7;font-weight:400;}'
+'.ct-meta{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:3px;max-width:160px;flex-shrink:0;}'
+'.ct-chip{font-size:9px;font-weight:700;padding:2px 7px;border-radius:10px;white-space:nowrap;}'
+'.ct-chip-approved{background:#e3f4e8;color:#1e7a3c;}'
+'.ct-chip-pending{background:#fff4d6;color:#8a6100;}'
+'.ct-chip-cancellation{background:#ffe9e3;color:#c2410c;}'
+'.ct-chip-rejected{background:#e11d48;color:#fff;}'
+'.ct-deal{font-family:inherit;font-size:9px;font-weight:700;padding:2px 7px;border-radius:10px;cursor:pointer;white-space:nowrap;'
+'background:#fff;color:var(--c);border:1.5px solid var(--c);}'
+'.ct-deal:hover{background:var(--c);color:#fff;}'
// Notes row (inside toolbar)
+'.ct-notes{border-top:1px solid #f3e2b8;background:#fffaf0;cursor:pointer;}'
+'.ct-notes-hd{display:flex;justify-content:space-between;align-items:center;padding:6px 12px;font-size:11px;font-weight:700;color:#8a6100;}'
+'.ct-notes-body{padding:0 12px 9px;font-size:11px;line-height:1.55;color:#3d4b4d;white-space:pre-wrap;word-break:break-word;max-height:180px;overflow:auto;}'
// Collapsed bubble: white with ring so it stands out on any background
+'#ctToolbarIcon{position:fixed;bottom:20px;right:20px;z-index:999999;cursor:pointer;animation:ctPopIn 0.2s ease-out;}'
+'#ctToolbarIcon:hover .ct-collapsed-bubble{transform:scale(1.08);}'
+'.ct-collapsed-bubble{width:46px;height:46px;border-radius:50%;background:#fff;'
+'box-shadow:0 0 0 3px #fff,0 4px 16px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;position:relative;transition:transform 0.15s;box-sizing:border-box;}'
+'.ct-collapsed-plane{font-size:20px;line-height:1;color:#00434e;}'
+'.ct-collapsed-notes-dot{position:absolute;top:-4px;right:-4px;background:#f59e0b;color:#fff;font-size:8px;font-weight:800;'
+'min-width:16px;height:16px;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:0 3px;border:2px solid #fff;line-height:1;}'
// Non-GDS hotel badge
+'#ctNonGdsBadge{position:absolute;top:8px;right:8px;z-index:999999;width:260px;background:#fff;border:1px solid #e3eaeb;border-left:4px solid #ff2e5f;'
+'border-radius:10px;box-shadow:0 4px 16px rgba(0,67,78,0.16);font-family:Aptos,"Segoe UI",Arial,sans-serif;padding:10px 14px;pointer-events:none;animation:ctPopIn 0.2s ease-out;}'
+'.ct-nongds-header{display:flex;align-items:center;gap:8px;margin-bottom:4px;}.ct-nongds-icon{font-size:14px;}'
+'.ct-nongds-title{font-size:11px;font-weight:800;color:#00434e;letter-spacing:0.3px;}.ct-nongds-body{font-size:10.5px;color:#3d4b4d;line-height:1.4;}'
// Popups
+'.ct-popup{position:fixed;z-index:1000001;width:240px;max-height:calc(100vh - 16px);overflow:auto;background:#fff;border-radius:12px;'
+'box-shadow:0 10px 30px rgba(0,67,78,0.2);border:1px solid #e3eaeb;padding:6px;opacity:0;transform:translateY(6px);transition:opacity 0.15s ease,transform 0.15s ease;font-family:Aptos,"Segoe UI",Arial,sans-serif;}'
+'.ct-popup#ctActionsPopup{width:290px;}'
+'.ct-popup-label{font-size:9px;font-weight:700;color:#5b7f85;text-transform:uppercase;letter-spacing:0.6px;padding:6px 8px 3px;}'
+'.ct-popup-btn{display:block;width:100%;text-align:left;padding:7px 10px;margin:1px 0;background:transparent;color:#1f3437;border:none;border-radius:8px;'
+'font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;transition:background 0.1s,color 0.1s;}'
+'.ct-popup-btn:hover{background:#eef5f6;color:#00434e;}'
+'.ct-hl-btn{background:#f2f7f8;color:#00434e;font-weight:600;}.ct-hl-btn:hover{background:#e2eef0;}'
+'.ct-missed-ttl-btn{background:#fff1f2;color:#be123c;font-weight:600;}.ct-missed-ttl-btn:hover{background:#ff2e5f;color:#fff;}'
+'.ct-popup-divider{height:1px;background:#e3eaeb;margin:6px 4px;}'
+'.ct-ticket-note{font-size:9px;color:#8aa3a7;font-style:italic;text-align:center;padding:4px 0;}'
+'.ct-tkt-row{display:flex;gap:4px;margin:4px 0;}.ct-tkt-row .ct-popup-btn{flex:1;text-align:center;padding:7px 2px;font-size:10px;background:#f2f7f8;}'
+'.ndc-label{background:#00434e;color:#fff;padding:1px 5px;border-radius:4px;font-size:8px;font-weight:700;margin-left:5px;}'
+'.emd-label{background:#f59e0b;color:#fff;padding:1px 5px;border-radius:4px;font-size:8px;font-weight:700;margin-left:5px;}'
+'.ct-method-select{width:100%;padding:6px 8px;border-radius:8px;border:1px solid #e3eaeb;font-size:11px;background:#fff;cursor:pointer;font-family:inherit;margin-top:4px;color:#00434e;}'
+'.ct-method-select:hover{border-color:#00434e;}'
+'.ct-sc-table{width:100%;border-collapse:collapse;margin-top:4px;}.ct-sc-table tr:hover{background:#eef5f6;}'
+'.ct-sc-table td{padding:5px 6px;font-size:10.5px;color:#1f3437;}.ct-sc-table td:first-child{white-space:nowrap;padding-right:10px;}'
+'#ctToolbar kbd,.ct-popup kbd{background:#f2f7f8;border:1px solid #e3eaeb;border-radius:4px;padding:1px 5px;font-size:9px;font-family:Consolas,monospace;color:#5b7f85;float:right;}'
+'.save-pnr-message{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#00434e;color:#fff;padding:16px 28px;border-radius:12px;z-index:1000003;'
+'font-size:13px;font-weight:700;box-shadow:0 8px 28px rgba(0,0,0,0.3);text-align:center;max-width:300px;line-height:1.5;animation:ctFadeOut 4s forwards;}'
+'@keyframes ctFadeOut{0%{opacity:1}65%{opacity:1}100%{opacity:0}}'
+'.ct-tnw-btn{background:#00434e !important;color:#fff !important;}.ct-tnw-btn:hover{background:#002d35 !important;}'
+'.ct-jq-btn{background:#ff6600 !important;color:#fff !important;}.ct-jq-btn:hover{background:#cc5200 !important;}'
+'.ct-tr-list-btn{flex:0 0 auto !important;width:auto !important;}'
;
document.head.appendChild(style);

// ── Mount ─────────────────────────────────────────────────────────────────────
var toolbar=document.createElement('div');
toolbar.id='ctToolbar';
toolbar.innerHTML=buildToolbarHTML(currentBookingInfo);
document.body.appendChild(toolbar);
  (function(){
if(ctApplyPos(toolbar))return;
var areaOut=document.querySelector('.area-out');
if(areaOut){
var r=areaOut.getBoundingClientRect();
toolbar.style.right=(window.innerWidth-r.right+16)+'px';
toolbar.style.bottom=(window.innerHeight-r.bottom+16)+'px';
}
})();
attachToolbarHandlers();
syncNotesBanner(currentBookingInfo);
syncNonGdsBadge(currentBookingInfo);
setTimeout(repositionBanner,50);

})();
