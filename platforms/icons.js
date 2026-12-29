/* One icon family for the page. Own drawings, no supplier marks. Two inks: cream line, coloured heart. */
(function () {
  'use strict';
  /* c = line, a = coloured shape, s = coloured line. 48 by 48 */
  var P = {
    chat: '<path class="c" d="M8 10h32v22H22l-9 8v-8H8z"/><path class="s" d="M16 18h16M16 25h9"/>',
    mail: '<rect class="c" x="6" y="11" width="36" height="26" rx="4"/><path class="s" d="M7 14l17 13 17-13"/>',
    doc: '<path class="c" d="M12 6h16l9 9v27H12z"/><path class="a" d="M27 6v10h10z"/><path class="s" d="M18 24h13M18 31h13"/>',
    code: '<path class="c" d="M16 13L5 24l11 11M32 13l11 11-11 11"/><path class="s" d="M27 9l-6 30"/>',
    app: '<rect class="c" x="6" y="9" width="36" height="30" rx="4"/><path class="c" d="M6 18h36"/><circle class="a" cx="12" cy="13.500" r="2"/><rect class="a" x="13" y="24" width="10" height="9" rx="2"/><path class="s" d="M29 25h7M29 32h7"/>',
    agent: '<rect class="c" x="9" y="16" width="30" height="22" rx="8"/><path class="c" d="M24 16V9M5 25v6M43 25v6"/><circle class="a" cx="24" cy="7" r="3.500"/><circle class="a" cx="18" cy="26" r="3"/><circle class="a" cx="30" cy="26" r="3"/>',
    team: '<circle class="a" cx="24" cy="14" r="6"/><path class="c" d="M12 39c0-9 5-14 12-14s12 5 12 14z"/><path class="c" d="M9 14.500a4 4 0 1 0 1-1M39 14.500a4 4 0 1 1-1-1M4 33c0-4 2-7 5-8M44 33c0-4-2-7-5-8"/>',
    person: '<circle class="a" cx="24" cy="14" r="7.500"/><path class="c" d="M9 41c0-10 6-16 15-16s15 6 15 16z"/>',
    flow: '<rect class="c" x="5" y="7" width="13" height="11" rx="3"/><rect class="c" x="30" y="30" width="13" height="11" rx="3"/><path class="s" d="M18 12.500h13a6 6 0 0 1 6 6V29M32 24l5 5 5-5"/><circle class="a" cx="12" cy="35" r="5"/><path class="c" d="M12 18v11"/>',
    blocks: '<rect class="c" x="6" y="25" width="16" height="16" rx="3"/><rect class="c" x="26" y="25" width="16" height="16" rx="3"/><rect class="a" x="16" y="6" width="16" height="16" rx="3"/>',
    plug: '<path class="c" d="M15 19h18v7a9 9 0 0 1-18 0zM24 35v8"/><path class="s" d="M19 7v11M29 7v11"/>',
    graph: '<path class="c" d="M24 24L10 12M24 24l15-9M24 24L13 38M24 24l12 13"/><circle class="a" cx="24" cy="24" r="6"/><circle class="c" cx="9" cy="11" r="4"/><circle class="c" cx="40" cy="14" r="4"/><circle class="c" cx="12" cy="39" r="4"/><circle class="c" cx="37" cy="38" r="4"/>',
    book: '<path class="c" d="M24 13c-5-4-11-4-18-3v27c7-1 13-1 18 3 5-4 11-4 18-3V10c-7-1-13-1-18 3zM24 13v27"/><path class="s" d="M12 18h6M12 25h6M30 18h6M30 25h6"/>',
    spark: '<path class="a" d="M22 6l4.500 12.500L39 23l-12.500 4.500L22 40l-4.500-12.500L5 23l12.500-4.500z"/><path class="c" d="M38 6v8M34 10h8M38 34v8M34 38h8"/>',
    router: '<circle class="a" cx="10" cy="24" r="5"/><path class="c" d="M15 24h7l9-13h10M22 24h19M22 24l9 13h10M37 7l4 4-4 4M37 20l4 4-4 4M37 33l4 4-4 4"/>',
    table: '<rect class="c" x="6" y="8" width="36" height="32" rx="4"/><path class="a" d="M10 8h28a4 4 0 0 1 4 4v6H6v-6a4 4 0 0 1 4-4z"/><path class="c" d="M6 29h36M18 18v22M30 18v22"/>',
    lake: '<path class="c" d="M5 17c0-5 8-9 19-9s19 4 19 9-8 9-19 9S5 22 5 17zM5 17v13c0 5 8 9 19 9s19-4 19-9V17"/><path class="s" d="M12 17c4-3 8 3 12 0s8 3 12 0"/>',
    db: '<ellipse class="a" cx="24" cy="11" rx="15" ry="5"/><path class="c" d="M9 11v26c0 3 7 5 15 5s15-2 15-5V11M9 20c0 3 7 5 15 5s15-2 15-5M9 29c0 3 7 5 15 5s15-2 15-5"/>',
    disk: '<rect class="c" x="6" y="8" width="36" height="14" rx="4"/><rect class="c" x="6" y="26" width="36" height="14" rx="4"/><circle class="a" cx="14" cy="15" r="2.700"/><circle class="a" cx="14" cy="33" r="2.700"/><path class="s" d="M24 15h11M24 33h11"/>',
    globe: '<circle class="c" cx="24" cy="24" r="18"/><path class="s" d="M6 24h36M24 6c7 6 7 30 0 36M24 6c-7 6-7 30 0 36"/>',
    gate: '<path class="c" d="M8 42V18a16 16 0 0 1 32 0v24M4 42h40"/><path class="a" d="M16 42V21a8 8 0 0 1 16 0v21z"/>',
    bolt: '<path class="a" d="M27 5L10 27h12l-3 16 18-23H25z"/><path class="c" d="M5 13h9M4 21h6M36 36h8M39 29h5"/>',
    box: '<path class="c" d="M24 5l17 9v20l-17 9-17-9V14z"/><path class="c" d="M7 14l17 9 17-9M24 23v20"/><path class="a" d="M15.500 9.500l17 9v6l-5 2.500v-6l-17-9z"/>',
    chip: '<rect class="c" x="11" y="11" width="26" height="26" rx="4"/><rect class="a" x="18" y="18" width="12" height="12" rx="2"/><path class="c" d="M18 5v6M30 5v6M18 37v6M30 37v6M5 18h6M5 30h6M37 18h6M37 30h6"/>',
    net: '<path class="c" d="M24 14v9M10 34v-5a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v5M24 23v11"/><rect class="a" x="18" y="4" width="12" height="10" rx="3"/><rect class="c" x="5" y="34" width="10" height="9" rx="3"/><rect class="c" x="19" y="34" width="10" height="9" rx="3"/><rect class="c" x="33" y="34" width="10" height="9" rx="3"/>',
    id: '<rect class="c" x="5" y="10" width="38" height="28" rx="4"/><circle class="a" cx="16" cy="21" r="4.500"/><path class="a" d="M8.500 33c.500-4 3-6.500 7.500-6.500s7 2.500 7.500 6.500z"/><path class="s" d="M29 20h8M29 28h8"/>',
    tag: '<path class="c" d="M6 8h16l20 20-14 14L6 22z"/><circle class="a" cx="15" cy="17" r="3.500"/><path class="s" d="M24 25l6 6"/>',
    list: '<rect class="c" x="8" y="7" width="32" height="35" rx="4"/><path class="s" d="M14 17l3 3 4-6M14 30l3 3 4-6"/><path class="c" d="M27 18h7M27 31h7"/><path class="a" d="M18 4h12v6H18z"/>',
    shield: '<path class="c" d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z"/><path class="s" d="M16 24l6 6 11-12"/>',
    gauge: '<path class="c" d="M7 36a19 19 0 1 1 34 0z"/><path class="s" d="M24 30l9-12"/><circle class="a" cx="24" cy="30" r="4"/>',
    scales: '<path class="c" d="M24 7v33M14 41h20M9 14h30"/><path class="a" d="M3 27l6-13 6 13a6 6 0 0 1-12 0zM33 27l6-13 6 13a6 6 0 0 1-12 0z"/>',
    coin: '<circle class="c" cx="24" cy="24" r="18"/><circle class="a" cx="24" cy="24" r="10"/><path class="k" d="M24 19v10M20 24h8"/>',
    search: '<circle class="c" cx="21" cy="21" r="14"/><path class="s" d="M31 31l11 11"/><circle class="a" cx="21" cy="21" r="6"/>',
    map: '<path class="c" d="M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5z"/><path class="c" d="M17 6v31M31 11v31"/><path class="a" d="M24 12a6 6 0 0 1 6 6c0 5-6 11-6 11s-6-6-6-11a6 6 0 0 1 6-6z"/>',
    gear: '<circle class="a" cx="24" cy="24" r="6"/><path class="c" d="M20.500 5h7l1.500 6 5 3 6-2 3.500 6-4.500 4v4l4.500 4-3.500 6-6-2-5 3-1.500 6h-7l-1.500-6-5-3-6 2-3.500-6 4.500-4v-4L4.500 18 8 12l6 2 5-3z"/>',
    lock: '<rect class="c" x="9" y="21" width="30" height="21" rx="4"/><path class="c" d="M15 21v-6a9 9 0 0 1 18 0v6"/><circle class="a" cx="24" cy="30" r="3.500"/><path class="s" d="M24 32v5"/>',
    key: '<circle class="c" cx="15" cy="24" r="10"/><circle class="a" cx="15" cy="24" r="4"/><path class="c" d="M25 24h18v8M35 24v6"/>',
    eye: '<path class="c" d="M4 24c5-9 12-13 20-13s15 4 20 13c-5 9-12 13-20 13S9 33 4 24z"/><circle class="a" cx="24" cy="24" r="6.500"/>',
    chart: '<path class="c" d="M6 6v36h36"/><rect class="a" x="13" y="25" width="6" height="12" rx="1.500"/><rect class="a" x="24" y="17" width="6" height="20" rx="1.500"/><rect class="a" x="35" y="9" width="6" height="28" rx="1.500"/>',
    hand: '<path class="c" d="M15 27V12a3 3 0 0 1 6 0v10M21 21V8a3 3 0 0 1 6 0v13M27 21V11a3 3 0 0 1 6 0v13M33 22v-5a3 3 0 0 1 6 0v11c0 9-5 15-13 15-6 0-9-3-12-8l-6-9a3 3 0 0 1 5-3l2 3"/><circle class="a" cx="26" cy="32" r="4"/>',
    clock: '<circle class="c" cx="24" cy="24" r="18"/><path class="s" d="M24 13v11l8 5"/>',
    folder: '<path class="c" d="M5 11h14l4 5h20v23H5z"/><path class="a" d="M5 21h38v4H5z"/>',
    stop: '<path class="c" d="M16 5h16l11 11v16L32 43H16L5 32V16z"/><path class="s" d="M17 17l14 14M31 17L17 31"/>',
    leak: '<path class="a" d="M24 5s13 14 13 23a13 13 0 0 1-26 0C11 19 24 5 24 5z"/><path class="k" d="M18 29a6 6 0 0 0 6 6"/>',
    target: '<circle class="c" cx="24" cy="24" r="18"/><circle class="c" cx="24" cy="24" r="10"/><circle class="a" cx="24" cy="24" r="4"/>',
    question: '<path class="c" d="M8 8h32v24H27l-9 9v-9H8z"/><path class="s" d="M20 17c0-6 9-5 8 0-1 3-4 3-4 6"/><circle class="a" cx="24" cy="27.500" r="1.800"/>',
    /* the five characters */
    office: '<path class="c" d="M5 42h38M9 42V13h19v29M28 22h11v20"/><path class="a" d="M14 18h4v5h-4zM21 18h4v5h-4zM14 28h4v5h-4zM21 28h4v5h-4z"/><path class="s" d="M33 28h2M33 35h2M12 13l7-7 6 7"/>',
    workshop: '<path class="c" d="M5 42h38M9 42V24h30v18"/><path class="a" d="M7 24l8-7v7l8-7v7l8-7v7l10-7v7z"/><path class="c" d="M33 16V6h5v9M16 42V32h9v10"/><path class="s" d="M31 32h4"/>',
    library: '<path class="c" d="M6 42h36M9 42V12h8v30M17 42V8h8v34"/><path class="a" d="M12 17h2v8h-2zM20 13h2v9h-2z"/><circle class="s" cx="34" cy="25" r="7"/><path class="s" d="M37 32l4 9"/>',
    ledger: '<path class="c" d="M8 7h26a4 4 0 0 1 4 4v31H12a4 4 0 0 1-4-4z"/><path class="c" d="M14 7v35"/><path class="s" d="M20 15h12M20 22h12"/><circle class="a" cx="27" cy="33" r="5.500"/>',
    harbour: '<circle class="s" cx="24" cy="9" r="4"/><path class="c" d="M24 13v25M16 19h16M8 27c0 8 7 13 16 13s16-5 16-13M8 27l-3 5M8 27l5 4M40 27l3 5M40 27l-5 4"/><circle class="a" cx="24" cy="26" r="4"/>'
  };
  function css(line, heart, dark) { return '<style>.c,.s,.k{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.c{stroke:' + line + '}.s{stroke:' + heart + '}.k{stroke:' + dark + '}.a{fill:' + heart + '}</style>'; }
  window.ICON = {
    P: P,
    /* for the page: colours come from CSS */
    svg: function (n, cls) { return '<svg class="gl' + (cls ? ' ' + cls : '') + '" viewBox="0 0 48 48" aria-hidden="true">' + (P[n] || P.app) + '</svg>'; },
    /* for the 3D scenes: a picture with fixed colours */
    url: function (n, line, heart, dark) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 48 48">' + css(line, heart, dark) + (P[n] || P.app) + '</svg>'); }
  };
})();
