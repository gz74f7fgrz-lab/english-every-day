/* Structural and editorial-coverage audit for English Every Day.
   Run after lessons.js and courses.js have loaded. This checks measurable structure,
   repetition and missing activities; it does NOT certify linguistic quality or CEFR level. */
(function () {
  const clean = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  const audit = (level, days) => {
    const words = days.flatMap(d => (d.words || []).map(x => clean(x.en)));
    const phrases = days.flatMap(d => (d.phrases || []).map(x => clean(x.en)));
    const uniqueWords = new Set(words).size;
    const uniquePhrases = new Set(phrases).size;
    const grammarDays = days.filter(d => d.grammar && d.grammarNote && d.exercise).length;
    const readingDays = days.filter(d => d.reading && d.reading.text && d.reading.question &&
      Array.isArray(d.reading.options) && d.reading.options.length >= 3 &&
      Number.isInteger(d.reading.answer) && d.reading.explanation).length;
    const listeningDays = days.filter(d => d.listening && d.listening.text && d.listening.question &&
      Array.isArray(d.listening.options) && Number.isInteger(d.listening.answer) &&
      d.listening.explanation).length;
    const malformedDays = days.filter(d => !d.title || !Array.isArray(d.words) ||
      d.words.length !== 15 || !Array.isArray(d.phrases) || d.phrases.length !== 15).map(d => d.id);
    return {
      level, days: days.length, wordEntries: words.length, distinctWords: uniqueWords,
      repeatedWordEntries: words.length - uniqueWords, phraseEntries: phrases.length,
      distinctPhrases: uniquePhrases, repeatedPhraseEntries: phrases.length - uniquePhrases,
      grammarWithExercise: grammarDays, readingWithQuestions: readingDays,
      listeningWithQuestions: listeningDays, malformedDays,
      structuralPass: malformedDays.length === 0
    };
  };
  const rows = Object.entries(window.LEVEL_COURSES || {}).map(([level, days]) => audit(level, days));
  const b1 = (window.LESSONS || []).map((d, i) => ({
    ...d, id: d.id || i + 1,
    words: Array.isArray(d.words) ? d.words : String(d.words || "").split("\n").filter(Boolean).map(line => {
      const [en, ...it] = line.split("|"); return { en, it: it.join("|") };
    }),
    phrases: Array.isArray(d.phrases) ? d.phrases : String(d.phrases || "").split("\n").filter(Boolean).map(line => {
      const [en, ...it] = line.split("|"); return { en, it: it.join("|") };
    })
  }));
  rows.push(audit("B1", b1));
  console.table(rows);
  const failures = rows.filter(r => !r.structuralPass || r.days !== 90 ||
    r.distinctWords < 1000 || r.distinctPhrases < 1000 ||
    r.grammarWithExercise !== r.days || r.readingWithQuestions !== r.days ||
    r.listeningWithQuestions !== r.days);
  console.warn("Editorial completion gates not met:", failures);
  return { rows, editorialPass: failures.length === 0 };
})();
