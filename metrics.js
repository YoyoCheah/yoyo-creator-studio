function rate(count, views) {
  if (
    count === "" ||
    count == null ||
    !Number.isFinite(+count) ||
    +count < 0 ||
    !Number.isFinite(+views) ||
    +views <= 0
  )
    return null;
  return (+count / +views) * 100;
}
function comparable(rows, platform, windowHours) {
  return rows.filter(
    (r) => r.platform === platform && Number(r.hours) === Number(windowHours),
  );
}
if (typeof module !== "undefined") module.exports = { rate, comparable };
