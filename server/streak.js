function addDays(date, days){
const d = new Date(`${date}T00:00:00Z`);

  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0,10);
}

export function getStreak(dates, today){
  const checkedDays = new Set(dates);
  let day = checkedDays.has(today) ? today : addDays(today, -1);
  let streak = 0;

  while(checkedDays.has(day)){
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}