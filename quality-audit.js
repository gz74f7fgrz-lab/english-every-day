/* Structural and editorial-coverage audit for English Every Day.
   Run after lessons.js, courses.js and all B1 editorial modules have loaded.
   Structural checks do not certify linguistic quality or CEFR alignment. */
(function () {
  const clean = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  const parseItems = value => Array.isArray(value) ? value :
    String(value || "").split("\n").filter(Boolean).map(line => {
      const [en, ...it] = line.split("|"); return { en, it: it.join("|") };
    });
  const audit = (level, days) => {
    const words = days.flatMap(d => parseItems(d.words).map(x => clean(x.en)));
    const phrases = days.flatMap(d => parseItems(d.phrases).map(x => clean(x.en)));
    const uniqueWords = new Set(words).size;
    const uniquePhrases = new Set(phrases).size;
    const grammarDays = days.filter(d => d.grammar && d.grammarNote && d.exercise &&
      d.exercise.prompt && d.exercise.answer && d.exercise.explanation).length;
    const hasQuestions = r => r && r.text && r.question && Array.isArray(r.options) &&
      r.options.length >= 3 && Number.isInteger(r.answer) && r.answer >= 0 &&
      r.answer < r.options.length && r.explanation;
    const readingDays = days.filter(d => Array.isArray(d.readings) ?
      d.readings.length >= 1 && d.readings.every(hasQuestions) : hasQuestions(d.reading)).length;
    const listeningDays = days.filter(d => Array.isArray(d.listenings) ?
      d.listenings.length >= 1 && d.listenings.every(hasQuestions) : hasQuestions(d.listening)).length;
    const malformedDays = days.filter(d => !d.title ||
      ![15, 75].includes(parseItems(d.words).length) ||
      ![15, 75].includes(parseItems(d.phrases).length)).map(d => d.id);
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
  const b1Base = (window.LESSONS || []).map((d, i) => ({
    ...d, id: d.id || i + 1,
    words: parseItems(d.words), phrases: parseItems(d.phrases)
  }));
  const b1Editorial = window.B1_EDITORIAL_DAYS || [];
  rows.push(audit("B1", [...b1Base, ...b1Editorial]));
  console.table(rows);
  const failures = rows.filter(r => !r.structuralPass || r.days !== 90 ||
    r.distinctWords < 1000 || r.distinctPhrases < 1000 ||
    r.grammarWithExercise !== r.days || r.readingWithQuestions !== r.days ||
    r.listeningWithQuestions !== r.days);
  console.warn("Editorial completion gates not met:", failures);
  return { rows, editorialPass: failures.length === 0 };
})();
