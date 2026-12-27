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

window.cueBody=`<nav class="toc" aria-label="Case study sections">${[['cq1','Challenge'],['cq2','Data'],['cq3','Research'],['cq4','Goals'],['cq5','Flow'],['cq6','Design decisions'],['cqdemo','Try the flow'],['cq9','Edge paths'],['cq11','Outcomes']].map(([i,t])=>`<a href="#${i}">${t}</a>`).join('')}</nav>`
+sec('cq1',1,'The challenge','What should I watch <em>tonight?</em>',['It’s Friday evening. Someone opens a streaming app, scrolls for twenty minutes and leaves without watching anything. The task: design a mobile experience that helps them find something in about two minutes.'],
 rules([['Who it’s for','Someone with a free evening, a mood they can roughly describe and no particular title in mind.'],['Scope','From opening the app to pressing play, including what happens when the suggestions miss.'],['Constraints','A design exercise with fictional session data. Film titles and posters are used only as mock content.']])
 +`<div class="rule" style="margin-top:5%"><b>My role</b><p>Solo UX/UI designer. I read the data, mapped the journey, designed the mobile screens and prototype in Figma and wrote the interface copy.</p></div>`)
+sec('cq2',2,'The data','Browsing is where <em>people stall.</em>',['The exercise came with 200 sessions of sample data. Search is used less than browsing, but it gets people to a film more often and much faster.'],
 rules([['Browse: started a film','48 of 120 sessions.','40%'],['Search: started a film','40 of 80 sessions.','50%']])
 +rules([['Browse: within 2 minutes','18 of 120 sessions.','15%'],['Search: within 2 minutes','26 of 80 sessions.','33%']])
 +aside('How far I trust it','These are clues, not proof. People who search probably arrive knowing what they want, so search may look better because of who uses it and not because of how it works. The design question I took from it: how can a browser get some of the certainty a searcher already has?'))
+sec('cq3',3,'Research','What I’d ask <em>before building.</em>',['The exercise had no user interviews. These are the questions and measures I’d add to find out why people leave.'],
 rules([['The last time','“Tell me about the last evening you gave up. What were you looking at when you closed the app?”'],['The starting point','“Before you open the app, what do you already know? Mood, time, who’s watching?”'],['The deciding moment','“What made you press play the last time it was easy?”']])
 +rules([['Time to play','From app open to first play, as a median and not only an average.'],['Where they leave','Titles opened, previews watched and the last screen before exit.'],['Did it stick?','Whether the film is still playing after ten minutes. A fast wrong pick isn’t a win.']]))
+sec('cq4',4,'Goals','Fewer choices, <em>better reasons.</em>',['I started from three assumptions and turned each into something the design has to do. None of them is validated yet.'],
 rules([['Assumption 01','A long feed asks people to compare too many things at once.'],['Assumption 02','People know their mood, their time and their company more easily than a title.'],['Assumption 03','One clear reason per film helps more than a longer synopsis.']])
 +rules([['A small set','Offer three films, with a way to ask for three more.'],['Ask what they know','Mood, time and company, already filled in where possible.'],['Say why it fits','Show the match, the finish time and who it suits before playing.']]))
+sec('cq5',5,'The flow','Two taps to a <em>shortlist.</em>',['The main path goes from Home to a film in five steps. I mapped the two places it can break before drawing them.'],
 `<div class="dvflow cqflow">${lane('Main path',['Home','Mood, time, company','Three films','Preview','Play'])}${lane('Nothing feels right',['Three films','Say what’s off','Three new films','Preview','Play'])}${lane('Film not in plan',['Third film','Watch preview','Premium notice','Closest match','Play'])}</div>`
 +aside('Options I ruled out','<strong>Better rows on the same feed.</strong> It improves the order but leaves the person with the same number of things to compare.','<strong>A longer quiz.</strong> More questions would spend the two minutes the person was trying to save.'))
+sec('cq6',6,'Starting point','Ask about tonight, <em>not titles.</em>',['Home leads with one action and keeps Continue watching within reach. The mood screen is pre-filled from the person’s usual Fridays, so someone who agrees with it only has to tap “Deal my 3”.','“Just surprise me” is there for people who don’t want to answer at all.'],
 `<div class="dvphones">${phone('home','Home: one clear way in')}${phone('filter','Mood, time and company, pre-filled')}</div>`
 +aside('Still open','A first-time user has no usual Friday. That version needs neutral defaults and different helper copy, and it’s the next state I’d design.'))
+sec('cq7',7,'The shortlist','Three tickets, <em>one hand.</em>',['Instead of a feed, the person gets three films as tickets. One sits in front, the others peek in from the sides, and a swipe moves between them. Tapping a ticket flips it.','The ticket is a reusable component: the same frame carries the number, poster, match or Premium label, title and language.'],
 `<div class="dvphones cqpanel cqtickets">${phone('three','No. 01, 94% match')}${phone('two','No. 02, 89% match')}${phone('third','No. 03, on Premium')}</div>`
 +aside('Why three?','Three is small enough to compare in one look and still gives a real choice. I’d test it against five before treating it as settled.'))
+sec('cq8',8,'Decide and play','Why this one, <em>tonight?</em>',['The preview plays a short trailer and lists three reasons in plain words. “Done by 11:38 pm if you start now” turns a running time into something a person can plan around.','Play is one tap from here, and the player keeps the same finish time in view.'],
 `<div class="dvphones">${phone('preview','Preview with reasons to watch')}${phone('watching','Playing, with the finish time')}</div>`
 +`<figure class="cqwide"><button type="button" data-zoom="${D}landscape.webp" data-cap="Landscape player" aria-label="Enlarge: Landscape player"><img loading="lazy" src="${D}landscape.webp" alt="Landscape player"></button><figcaption>Rotate for the landscape player</figcaption></figure>`)
+`<section class="csec dvstory" id="cqdemo"><div class="demo"><div><div class="tag">Interactive walkthrough</div><h3>Find tonight’s film.</h3><p>Step through the screens on each path.</p><div class="strip cqpaths"><button type="button" data-path="0" aria-pressed="true">Main path</button><button type="button" data-path="1" aria-pressed="false">Not in plan</button></div><p id="cqcap" aria-live="polite"></p><div class="strip"><button type="button" id="cqback">← Previous</button><button type="button" id="cqnext">Next →</button></div></div><button type="button" class="dvphone" aria-label="Enlarge screen"><i></i><img id="cqscreen" alt=""></button></div></section>`
+sec('cq9',9,'Edge paths','What if the three <em>miss?</em>',['A shortlist fails hard if there’s no way out. “None of these feel right?” asks what is wrong and uses that answer to deal again, without sending the person back to a feed.','If the chosen film needs Premium, the app says so plainly and offers the closest film the person can play right now.'],
 `<div class="cqsheets">${sheet('notfeeling','Say what’s off, or go to search')}${sheet('premium','Locked film, with a playable alternative')}</div>`
 +aside('A component doing two jobs','The mood tile, with its selected and unselected states, is used both to set the mood and to say what was wrong. One pattern to learn.'))
+sec('cq10',10,'States to add','What I’d design <em>next.</em>',['The screens cover the main path and two ways it can break. These are still missing.'],
 rules([['First visit','No viewing history, so nothing to pre-fill. Start neutral and say why.'],['No good match','If fewer than three films fit, show what there is and offer to loosen one filter.'],['Weak connection','If the preview can’t load, keep the reasons and the Play button usable.']]))
+sec('cq11',11,'Outcomes','How I’d know <em>it works.</em>',['This flow should help because it swaps an endless comparison for three options, each with a reason. That is a hypothesis: the design has not been tested with users or released.'],
 rules([['Success measure','Share of sessions that start a film within two minutes. In the sample data it is 22% overall (44 of 200) and 15% for browsing.'],['Guardrail','Share of those films still playing after ten minutes, so that speed doesn’t hide bad picks.'],['Biggest assumption','That people can name their mood quickly and will trust three films chosen from it.']])
 +`<div class="rule" style="margin-top:5%"><h4>What I’d test first</h4><p>Give people a free Friday as the task, time them to play, then ask why they picked that film.</p></div>`);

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
