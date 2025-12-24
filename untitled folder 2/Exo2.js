// Exo2

function mean(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    console.log("Please provide an array of scores.");
    return;
  }
  const total = scores.reduce((sum, val) => sum + val, 0);
  const avg = total / scores.length;
  console.log("Average:", avg.toFixed(2));
  return avg;
}
module.exports = mean;
