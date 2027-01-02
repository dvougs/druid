const codexLooks={
 'siel-hollowroot':'A slight, quick wood elf with copper-brown skin, freckles, large amber-gold eyes and long ginger-red hair in loose birch-cord braids. She wears practical greens and browns, a leather jerkin, a short hooded cloak and well-worn boots, and carries a sickle and a pouch of herbs and seeds.',
 'bryn-ashgrove':'A lean, weathered half-elf with light-blue eyes, an uneven jaw-length dark-brown cut and a notch in her left ear. She wears a grey wolf-pelt mantle, patched green leathers and an emerald-green leaf pin, and carries a long yew bow and shortsword.',
 'nevra-sathe':'A small, slight human woman of twenty-three, very straight-backed, with pale skin, fair hair loose at the neck, clear grey eyes and a small scar through one eyebrow. Fine red lines run over her hands and arms to a closed eye tattoo between her shoulder blades; she usually wears dark clothes, gloves and a grey travelling cloak.',
 'fenwick-harpell':'Tall, thin and bent, with round spectacles, ink-stained fingers and a long grey beard tucked into his belt. He wears a patched violet coat with many pockets and a straw hat with a burned hole.',
 'orrin-hollowroot':'A tall, lean wood elf with a silver-streaked braid, old burn scars on his hands and a black walnut staff. His hawk is Kesh.'
};
function storyReferences(id){let refs=codexStoryLinks[id]||[];if(!refs.length)return '';let chaptersHere=[...new Set(refs.map(r=>r.chapter))];return '<section class="codex-story-trail"><h2>In the chronicle</h2><p>Follow the scenes in which this entry appears.</p>'+chaptersHere.map(n=>{let group=refs.filter(r=>r.chapter===n),label=chapters[n-1]?.cht||('Chapter '+n);return '<div class="codex-chapter-links"><small>CHAPTER '+roman[n]+' · '+label+'</small>'+group.map(r=>r.scene?link('journal/'+n+'/full-'+n+'-'+r.scene,r.title+' ↗','codex-scene-link'):link('journal/'+n,'Open chapter ↗','codex-scene-link')).join('')+'</div>'}).join('')+'</section>'}
function codexProfile(id){
 const redirect={'ostric-hale':'ostric','timber-crew':'neverwinter-timber-crew','burrow-voice':'fenwick-harpell','old-mother-brindle':'hamund-farm','della':'hamund-family','hamund':'hamund-family','hamund-children':'hamund-family'};id=redirect[id]||id;
 const e=codex.find(x=>x.id===id);if(!e)return field();
 const portraits={'siel-hollowroot':['siel-face','Siel Hollowroot'],'nevra-sathe':['nevra-portrait','Nevra Sathe'],'bryn-ashgrove':['codex-bryn','Bryn Ashgrove'],'fenwick-harpell':['codex-fenwick','Fenwick Harpell'],'orrin-hollowroot':['codex-orrin','Orrin Hollowroot'],'grandmother':['grandmother','Ysolde at the holt']};
 let art=portraits[id]?'<div class="codex-profile-portrait">'+pic(...portraits[id])+'</div>':ink(e);
 let sentences=e.summary.match(/[^.!?]+[.!?]+(?:[”’"']+)?(?:\s+|$)|[^.!?]+$/g)||[e.summary],paragraphs=[];
 for(let i=0;i<sentences.length;i+=3)paragraphs.push(sentences.slice(i,i+3).join('').trim());
 let about=paragraphs.map(p=>'<p>'+p+'</p>').join('');let look=codexLooks[id]?'<section class="codex-look"><h2>Appearance</h2><p>'+codexLooks[id]+'</p></section>':'';
 let gallery=id==='siel-hollowroot'?'<div class="siel-full siel-gallery">'+pic('siel-full','Siel Hollowroot, full-body portrait')+pic('siel-morning','Siel at the burrow')+'</div>':'';
 let related=quests.filter(q=>(q.codex||[]).includes(id)).map(q=>link('quests/'+q.status,q.title+' ↗','ref')).join('');
 return link('codex','← Codex')+'<article class="codex-profile">'+art+title(kinds[e.kind],e.name)+'<div class="codex-profile-meta"><span>'+e.role+'</span><span>'+((e.status||'unknown').replace(/^alive$/,'alive'))+'</span></div>'+(e.attitude?'<p class="codex-disposition">'+e.attitude+'</p>':'')+'<div class="codex-profile-story"><h2>What the story has revealed</h2>'+about+'</div>'+look+gallery+storyReferences(id)+(related?'<section><h2>Related quests</h2>'+related+'</section>':'')+'<p class="codex-asof">Chronicle current through 11 Uktar 1491 · End of Chapter VII</p></article>';
}
