// lip-sync: paste the *_segs.json from voice3.build as SEGS. mouthAt(t,role,closed) opens the mouth with the real voice of that role.
function mouthAt(t,role,closed){for(const s of SEGS){if(s.role!==role||t<s.start||t>=s.end)continue;const e=s.env25[Math.min(s.env25.length-1,Math.floor((t-s.start)*25))]||0;return e>.12?'yell':e>.05?'o':closed}return closed}
function talking(t,role){for(const s of SEGS)if(s.role===role&&t>=s.start&&t<s.end)return 1;return 0}
