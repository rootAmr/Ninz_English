export function activePromotion(promos, packageId, now = new Date()) {
  return promos.find(p => {
    if (p.packageId !== packageId || p.status !== 'approved' || !p.start || !p.end || !p.timeZone) return false;
    const today = new Intl.DateTimeFormat('en-CA', {timeZone:p.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
    return today >= p.start && today <= p.end;
  });
}
