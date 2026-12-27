'use strict';

// All inputs are small, synthetic excerpts from the linked tools' public demos.
const examples = (() => {
  const ids = [
    ['R-01', '000421', 'Blue spool'],
    ['R-02', '672941835064281957', 'Paper clips'],
    ['R-03', '03-04', 'Index cards'],
    ['R-06', '008900', 'Ink']
  ];
  const returned = [
    ['R-02', '672941835064281000'],
    ['R-01', '421'],
    ['R-03', '03-04'],
    ['R-09', 'B851']
  ];

  function rowPairs() {
    const source = new Map(ids.map(r => [r[0], r[1]]));
    const back = new Map(returned);
    return [...new Set([...source.keys(), ...back.keys()])].map(key => {
      const a = source.get(key), b = back.get(key);
      return {key, a, b, kind: !source.has(key) ? 'added' : !back.has(key) ? 'missing' :
        a === b ? 'same' : a.replace(/^0+/, '') === b ? 'zeros' : 'changed'};
    });
  }

  const names = ['d7cac1cf2fb4bac8d5c7e5b5a52e747874', '955c8e862f82a482dd2e747874'];
  const decode = (index, codec) => {
    const bytes = Uint8Array.from(names[index].match(/../g), pair => Number.parseInt(pair, 16));
    try { return new TextDecoder(codec, {fatal: true}).decode(bytes); }
    catch { return null; }
  };

  // [file name, example content]. A path comparison and a content comparison answer different questions.
  const shared = [['IMG_0381.HEIC','sample-a'], ['IMG_0420.JPG','sample-b']];
  const card = [...shared,['IMG_0381.MOV','clip'], ['IMG_0420.XMP','1012'], ['IMG_0478.JPG','sunset']];
  const copy = [...shared,['IMG_0420.XMP','1013'], ['Sunset.JPG','sunset'], ['NOTES.txt','note']];
  function photos(byContent) {
    const matches = card.map(([file, body]) => {
      const same = copy.find(([path]) => path === file);
      const other = byContent && copy.find(([, otherBody]) => otherBody === body);
      return {file, dest: same?.[0] || other?.[0], kind: same ? (same[1] === body ? 'same' : 'different') :
        other ? 'moved' : 'missing'};
    });
    const extras = copy.filter(([file]) => !matches.some(x => x.dest === file)).map(([dest]) => ({dest,kind:'added'}));
    return [...matches, ...extras];
  }

  // Half-open intervals in whole milliseconds. The last clip uses the ferry shot a second time.
  const rough = [[0,12000], [36000,46000], [64000,78000], [90000,98000]];
  const final = [[0,8000], [64000,78000], [102000,106000], [38000,46000], [90000,98000], [69000,73000]];
  function timeline(time) {
    let at = time;
    for (const [inPoint, outPoint] of rough) {
      if (at >= 0 && at < outPoint-inPoint) {
        const source = inPoint + at, dest = [];
        let position = 0;
        for (const [a,b] of final) {
          if (source >= a && source < b) dest.push(position + source-a);
          position += b-a;
        }
        return {source,dest};
      }
      at -= outPoint-inPoint;
    }
    return null;
  }

  const topic = [[7,'accept CRLF'],[23,'trim BOM']];
  const main = new Map([[7,'accept CRLF'],[23,'item 23']]);
  const hunks = () => topic.map(([line, text]) => ({line, text, actual:main.get(line), found:main.get(line) === text}));
  return {rowPairs,names,decode,card,copy,photos,timeline,hunks};
})();
