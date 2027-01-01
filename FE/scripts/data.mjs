const fields = {
  programs: ['name','description','kind','delivery','schedule'],
  packages: ['name','programId','price','currency','meetings'],
  promos: ['packageId','price','start','end','timeZone','status'],
  benefits: ['name','programIds','packageIds'],
  tutors: ['name','role','programIds'],
  contacts: ['label','url','verified'],
  profileDetails: ['tutorId','kind','value'],
  faq: ['question','answer','order'],
  about: ['text']
};
const positive = value => Number.isSafeInteger(value) && value > 0;

export function prepare(data, preview) {
  const ids = {};
  const fail = (type, row, field) => { throw Error(type + ' ' + row.id + ': ' + field); };
  for (const [type, keys] of Object.entries(fields)) {
    if (!Array.isArray(data[type])) throw Error(type + ': expected list');
    ids[type] = new Set();
    for (const row of data[type]) {
      if (!/^[a-z0-9-]+$/.test(row.id ?? '') || ids[type].has(row.id)) fail(type,row,'id');
      ids[type].add(row.id);
      if (!['draft','approved'].includes(row.status)) fail(type,row,'status');
      for (const key of keys) {
        const v = row[key];
        if (['start','end','timeZone'].includes(key) && v === null && row.status === 'draft') continue;
        const valid = key.endsWith('Ids') ? Array.isArray(v)
          : ['price','meetings'].includes(key) ? positive(v)
          : key === 'verified' ? typeof v === 'boolean'
          : key === 'order' ? Number.isInteger(v)
          : typeof v === 'string' && v.trim();
        if (!valid) fail(type,row,key);
      }
    }
  }
  for (const [type, list] of Object.entries(data)) {
    for (const row of list) {
      for (const [key, target] of Object.entries({tutorId:'tutors',programId:'programs',packageId:'packages',programIds:'programs',packageIds:'packages'})) {
        for (const id of [row[key] ?? []].flat()) if (!ids[target].has(id)) fail(type,row,key);
      }
      if(type === 'profileDetails') {
        if(!['bio','achievement','photo'].includes(row.kind)) fail(type,row,'kind');
        if(row.kind==='photo' && !/^images\/[a-zA-Z0-9_-]+\.(webp|png|jpg)$/.test(row.value)) fail(type,row,'value');
      }
      if (type === 'programs' && !['course','mentoring'].includes(row.kind)) fail(type,row,'kind');
      if (type === 'packages' && row.currency !== 'IDR') fail(type,row,'currency');
      if (type === 'contacts' && !/^(https:\/\/[^\s/]+\/|mailto:[^\s@]+@[^\s@]+$)/.test(row.url)) fail(type,row,'url');
      if (type === 'promos') {
        if(row.timeZone) { try { new Intl.DateTimeFormat('en',{timeZone:row.timeZone}); } catch { fail(type,row,'timeZone'); } }
        const parent = data.packages.find(p => p.id === row.packageId);
        if (row.price > parent.price) fail(type,row,'price');
        for (const key of ['start','end']) {
          if (row[key] === null) continue;
          const date = new Date(row[key]+'T00:00:00Z');
          if (!Number.isFinite(+date) || date.toISOString().slice(0,10) !== row[key]) fail(type,row,key);
        }
        if (row.start && row.end && row.start > row.end) fail(type,row,'end before start');
      }
    }
  }
  const out = {};
  for (const [type, keys] of Object.entries(fields)) {
    out[type] = data[type].filter(r => preview || r.status === 'approved')
      .map(row => Object.fromEntries(['id',...keys].map(k => [k,row[k]])));
  }
  const has = (type,id) => out[type].some(r=>r.id===id);
  out.packages = out.packages.filter(r=>has('programs',r.programId));
  out.promos = out.promos.filter(r=>has('packages',r.packageId));
  for (const row of [...out.benefits,...out.tutors]) {
    row.programIds = row.programIds.filter(id=>has('programs',id));
    if (row.packageIds) row.packageIds = row.packageIds.filter(id=>has('packages',id));
  }
  out.benefits = out.benefits.filter(r=>r.programIds.length || r.packageIds.length);
  out.profileDetails = out.profileDetails.filter(r=>has('tutors',r.tutorId));
  out.contacts = out.contacts.filter(r=>(preview || r.verified) && (!r.url.includes('wa.me') || r.verified));
  return out;
}
