/* Structural audit for English Every Day.
   Run in the browser console after courses.js and lessons.js have loaded.
   Checks data integrity, not idiomatic quality or CEFR certification. */
(function () {
  const clean = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  const audit = (level, days) => {
    const words = days.flatMap(d => (d.words || []).map(x => clean(x.en)));
    const phrases = days.flatMap(d => (d.phrases || []).map(x => clean(x.en)));
    return {
      level,
      days: days.length,
      wordEntries: words.length,
      distinctWords: new Set(words).size,
      repeatedWordEntries: words.length - new Set(words).size,
      phraseEntries: phrases.length,
      distinctPhrases: new Set(phrases).size,
      repeatedPhraseEntries: phrases.length - new Set(phrases).size,
      malformedDays: days.filter(d => !d.title || !d.grammar || !d.grammarNote ||
        !Array.isArray(d.words) || d.words.length !== 15 ||
        !Array.isArray(d.phrases) || d.phrases.length !== 15).map(d => d.id)
    };
  };
  const rows = Object.entries(window.LEVEL_COURSES || {}).map(([level, days]) => audit(level, days));
  const b1 = (window.LESSONS || []).map(day => ({
    ...day,
    words: String(day.words || "").split("\\n").filter(Boolean).map(line => {
      const [en, ...it] = line.split("|"); return { en, it: it.join("|") };
    }),
    phrases: String(day.phrases || "").split("\\n").filter(Boolean).map(line => {
      const [en, ...it] = line.split("|"); return { en, it: it.join("|") };
    })
  }));
  rows.push(audit("B1", b1));
  console.table(rows);
  return rows;
})();