/* Cue case study: page body and click-through walkthrough. */
(()=>{
const D='/work/cue/';
const phone=(f,c)=>`<figure><button class="dvphone" type="button" data-zoom="${D+f}.webp" data-cap="${c}" aria-label="Enlarge: ${c}"><i></i><img loading="lazy" src="${D+f}.webp" alt="${c}"></button><figcaption>${c}</figcaption></figure>`;
const sheet=(f,c)=>`<figure><button type="button" data-zoom="${D+f}.webp" data-cap="${c}" aria-label="Enlarge: ${c}"><img loading="lazy" src="${D+f}.webp" alt="${c}"></button><figcaption>${c}</figcaption></figure>`;
const TOTAL=11;
const sec=(id,n,k,h,ps,body='')=>`<section class="csec dvstory" id="${id}"><div class="hd"><div class="k"><span>${k}</span><small>Part ${n} of ${TOTAL}</small></div><div class="t"><h3>${h}</h3>${ps.map(t=>`<p>${t}</p>`).join('')}</div></div>${body}</section>`;
const rules=a=>`<div class="row">${a.map(([h,p,num])=>`<div class="rule">${num?`<span class="num">${num}</span>`:''}<h4>${h}</h4><p>${p}</p></div>`).join('')}</div>`;
const aside=(b,...p)=>`<aside><b>${b}</b>${p.map(t=>`<p>${t}</p>`).join('')}</aside>`;
const lane=(b,a)=>`<div class="lane"><b>${b}</b><ol>${a.map(t=>`<li>${t}</li>`).join('')}</ol></div>`;

const src=(u,t)=>`<a class="cqsrc" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const GN='https://www.prnewswire.com/news-releases/new-gracenote-report-highlights-impact-of-ineffective-content-discovery-on-consumer-happiness-with-streaming-302605330.html';
const NF='https://doi.org/10.1145/2843948';
const BO='https://doi.org/10.1145/1864708.1864724';

window.cueBody=`<nav class="toc" aria-label="Case study sections">${[['cq1','Problem'],['cq2','Research'],['cq3','Why it happens'],['cq4','Goals'],['cq5','Flow'],['cq6','Solution'],['cqdemo','Try the flow'],['cq9','Recovery'],['cq10','Validation'],['cq11','Outcome']].map(([i,t])=>`<a href="#${i}">${t}</a>`).join('')}</nav>`
+sec('cq1',1,'The problem','The evening goes into <em>choosing.</em>',['You open a streaming app to relax. You scroll past row after row, open a few titles, watch half a trailer and close the app. Nothing was wrong with the catalogue. Choosing from it was the hard part.'],
 rules([['Who feels it','Someone with a free evening, a rough mood and no particular title in mind.'],['What breaks','Browsing has no natural end, so there’s always one more row to check.'],['What I set out to do','Get that person from opening the app to a film they feel good about, with as little comparing as possible.']])
 +`<div class="rule" style="margin-top:5%"><b>My role</b><p>Solo UX/UI designer on a concept project: research, journey, mobile screens, prototype and interface copy.</p></div>`)
+sec('cq2',2,'Research','This isn’t just <em>a feeling.</em>',['I started with published research to see how common the problem is and how long people actually last.'],
 rules([['Time spent searching',`Global average before people find something to watch. ${src(GN,'Gracenote, 2025')}`,'14 min'],['Give up',`Share who abandon the session when the search fails. ${src(GN,'Gracenote, 2025')}`,'19%'],['Patience',`How long a typical member browses before losing interest, after 10 to 20 titles. ${src(NF,'Netflix researchers, 2015')}`,'60–90 s']])
 +aside('What surprised me',`More good options don’t automatically help. In a ${src(BO,'study of film recommendations')}, a list of 20 did not satisfy people more than a list of 5: the extra appeal was cancelled out by the extra effort of choosing.`))
+sec('cq3',3,'Why it happens','Three reasons people <em>stall.</em>',['Putting the research next to the usual streaming home screen, I traced the drop-off to three causes. This is my reading, and it shaped every screen.'],
 rules([['Too much to compare','Rows of similar posters ask people to weigh dozens of options at once.','01'],['The wrong first question','Apps ask “which title?” when people only know their mood, their time and who’s with them.','02'],['No reason to commit','A poster and a synopsis don’t say why this film suits tonight.','03']]))
+sec('cq4',4,'Goals','Fewer choices, <em>better reasons.</em>',['Each cause became one thing the design has to do.'],
 rules([['A small set','Offer three films, with a way to ask for three more.'],['Ask what they know','Mood, time and company, already filled in where possible.'],['Say why it fits','Show the match, the finish time and who it suits before playing.']]))
+sec('cq5',5,'The flow','Two taps to a <em>shortlist.</em>',['The main path goes from Home to a film in five steps. I mapped the two places it can break before drawing them.'],
 `<div class="dvflow cqflow">${lane('Main path',['Home','Mood, time, company','Three films','Preview','Play'])}${lane('Nothing feels right',['Three films','Say what’s off','Three new films','Preview','Play'])}${lane('Film not in plan',['Third film','Watch preview','Premium notice','Closest match','Play'])}</div>`
 +aside('Options I ruled out','<strong>Better rows on the same feed.</strong> It improves the order but leaves the person with the same number of things to compare.','<strong>A longer quiz.</strong> More questions would spend the patience the person has left.'))
+sec('cq6',6,'Start','Ask about tonight, <em>not titles.</em>',['Home leads with one action and keeps Continue watching within reach. The mood screen is pre-filled from the person’s usual Fridays, so someone who agrees with it only has to tap “Deal my 3”.','“Just surprise me” is there for people who don’t want to answer at all.'],
 `<div class="dvphones">${phone('home','Home: one clear way in')}${phone('filter','Mood, time and company, pre-filled')}</div>`
 +aside('Still open','A first-time user has no usual Friday. That version needs neutral defaults and different helper copy, and it’s the next state I’d design.'))
+sec('cq7',7,'Shortlist','Three tickets, <em>one hand.</em>',['Instead of a feed, the person gets three films as tickets. One sits in front, the others peek in from the sides, and a swipe moves between them. Tapping a ticket flips it.','The ticket is a reusable component: the same frame carries the number, poster, match or Premium label, title and language.'],
 `<div class="dvphones cqpanel cqtickets">${phone('three','No. 01, 94% match')}${phone('two','No. 02, 89% match')}${phone('third','No. 03, on Premium')}</div>`
 +aside('Why three?','Three is small enough to compare in one look and still gives a real choice. I’d test it against five before treating it as settled.'))
+sec('cq8',8,'Decide','Why this one, <em>tonight?</em>',['The preview plays a short trailer and lists three reasons in plain words. “Done by 11:38 pm if you start now” turns a running time into something a person can plan around.','Play is one tap from here, and the player keeps the same finish time in view.'],
 `<div class="dvphones">${phone('preview','Preview with reasons to watch')}${phone('watching','Playing, with the finish time')}</div>`
 +`<figure class="cqwide"><button type="button" data-zoom="${D}landscape.webp" data-cap="Landscape player" aria-label="Enlarge: Landscape player"><img loading="lazy" src="${D}landscape.webp" alt="Landscape player"></button><figcaption>Rotate for the landscape player</figcaption></figure>`)
+`<section class="csec dvstory" id="cqdemo"><div class="demo"><div><div class="tag">Interactive walkthrough</div><h3>Find tonight’s film.</h3><p>Step through the screens on each path.</p><div class="strip cqpaths"><button type="button" data-path="0" aria-pressed="true">Main path</button><button type="button" data-path="1" aria-pressed="false">Not in plan</button></div><p id="cqcap" aria-live="polite"></p><div class="strip"><button type="button" id="cqback">← Previous</button><button type="button" id="cqnext">Next →</button></div></div><button type="button" class="dvphone" aria-label="Enlarge screen"><i></i><img id="cqscreen" alt=""></button></div></section>`
+sec('cq9',9,'Recovery','What if the three <em>miss?</em>',['A shortlist fails hard if there’s no way out. “None of these feel right?” asks what is wrong and uses that answer to deal again, without sending the person back to a feed.','If the chosen film needs Premium, the app says so plainly and offers the closest film the person can play right now.'],
 `<div class="cqsheets">${sheet('notfeeling','Say what’s off, or go to search')}${sheet('premium','Locked film, with a playable alternative')}</div>`
 +aside('A component doing two jobs','The mood tile, with its selected and unselected states, is used both to set the mood and to say what was wrong. One pattern to learn.'))
+sec('cq10',10,'Validation','Checking it against <em>the problem.</em>',['I walked the clickable prototype through each path and checked it against the three causes. This is a design review, not a user test.'],
 rules([['From Home to playing','Home, “Deal me 3 films”, “Deal my 3”, “Watch preview”, “Play now”.','4 taps'],['Films to compare','One in focus, two waiting at the sides.','3'],['Ways out of a miss','A new set of three, or a playable match for a locked film.','2']])
 +aside('Gaps it showed','A first visit has no history to pre-fill from. The app also needs a state for fewer than three good matches, and one for a preview that can’t load on a weak connection.'))
+sec('cq11',11,'Outcome','A shortlist instead of <em>a feed.</em>',['The result is a connected mobile prototype: mood filter, three-ticket shortlist, preview with reasons, player and two recovery paths. It is a concept that hasn’t been released, so there are no usage numbers yet.'],
 rules([['Next: user test','Five people, one free-evening task. Time them to play and ask why they picked that film.'],['Success measure','Median time from opening the app to playing a film.'],['Guardrail','Share of those films still playing after ten minutes, so speed doesn’t hide bad picks.']]));

const PATHS=[[['home','Start from Home'],['filter','Set mood, time and company'],['three','Three films are dealt'],['preview','Check why it fits'],['watching','Playing']],
 [['third','The third film is on Premium'],['premium','The app explains and offers a film in the plan']]];
window.wireCue=()=>{
 const el=id=>document.getElementById(id);let path=0,i=0;
 const draw=()=>{const s=PATHS[path],[f,c]=s[i],img=el('cqscreen'),btn=img.closest('button');
  img.src=D+f+'.webp';img.alt=c;img.style.objectFit=f==='premium'?'contain':'';img.style.objectPosition=f==='premium'?'bottom':'';img.style.background=f==='premium'?'#08080b':'';
  btn.dataset.zoom=D+f+'.webp';btn.dataset.cap=c;el('cqcap').textContent=(i+1)+' / '+s.length+'  ·  '+c;
  el('cqback').disabled=i===0;el('cqnext').textContent=i===s.length-1?'Restart':'Next →';
  document.querySelectorAll('.cqpaths button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.path===path)))};
 el('cqnext').onclick=()=>{i=(i+1)%PATHS[path].length;draw()};el('cqback').onclick=()=>{i=Math.max(0,i-1);draw()};
 document.querySelectorAll('.cqpaths button').forEach(b=>b.onclick=()=>{path=+b.dataset.path;i=0;draw()});draw();
};
})();
