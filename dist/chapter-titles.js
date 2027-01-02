/* Titles for the seven chapters of Aerendil’s chronicle. */
const chapterTitles=[
 'A Fox at the Door, Rot in the Water',
 'Ash in the Well, a Promise in Birch',
 'The Bear at the Last Spring',
 'Where Axes Wake the Wood',
 'The Door She Held Alone',
 'The Weeping Ash and the Living Staff',
 'The Road to the Yellow Door'
];
for(const entry of journal){const title=chapterTitles[entry.ch-1];if(!title)continue;if(entry.cht)entry.cht=title;if(entry.id==='chapter-'+entry.ch)entry.title=title;}
