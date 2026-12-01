export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateBackup(value: unknown): void {
  const fail = () => { throw new Error('Invalid KCK backup'); };
  if (!value || typeof value !== 'object') return fail();
  const b = value as Record<string, unknown>;
  if (b.schema !== 'kck-garden-v1' || !Array.isArray(b.records) || !Array.isArray(b.tasks)) return fail();
  const recordFields = ['id','date','time','point','bird','plant','behavior','weather','environment','season','status','observation','guess','next','notes','coffee','duration','count'];
  for (const [items, fields] of [[b.records, recordFields], [b.tasks, ['id','date','title','point','status','notes']]] as const) {
    const ids = new Set<string>();
    for (const r of items) {
      if (!r || typeof r !== 'object' || !fields.every(k => typeof r[k] === 'string')) return fail();
      if (!r.id.trim() || ids.has(r.id) || !validDate(r.date)) return fail();
      ids.add(r.id);
      if (fields === recordFields) {
        if (!r.point.trim() || !r.observation.trim() || (r.time !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))) return fail();
        if (![r.duration, r.count].every(n => n === '' || (Number.isFinite(Number(n)) && Number(n) >= 0))) return fail();
        if (r.count !== '' && !Number.isInteger(Number(r.count))) return fail();
        if (!Array.isArray(r.photos) || r.photos.length > 6 || r.photos.some((p: unknown) => typeof p !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(p) || p.length > 7 * 1024 * 1024)) return fail();
      } else if (!r.title.trim()) return fail();
    }
  }
}
