function mostRecent(text) {
  if (text.length > 1000) {
    return null; // или можно выбросить ошибку
  }
  const words = text.toLowerCase().match(/\b\w+\b/g);
  if (!words) return null;

  const frequency = {};
  for (const word of words) {
    frequency[word] = (frequency[word] || 0) + 1;
  }

  let maxCount = 0;
  let mostFrequentWord = null;

  for (const [word, count] of Object.entries(frequency)) {
    if (count > maxCount) {
      maxCount = count;
      mostFrequentWord = word;
    }
  }

  return mostFrequentWord;
}