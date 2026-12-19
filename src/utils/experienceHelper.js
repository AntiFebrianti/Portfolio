// HITUNG TOTAL EXPERIENCE (UNTUK HERO / ABOUT)
export function calculateExperience(jobs) {
  const now = new Date();
  let totalMonths = 0;

  jobs.forEach(job => {
    const start = new Date(job.start_date + "-01");
    const end = job.end_date
      ? new Date(job.end_date + "-01")
      : now;

    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth()) + 1;

    totalMonths += months;
  });

  const years = Math.floor(totalMonths / 12);

  let expValue = "0";
  if (totalMonths >= 12) {
    expValue = totalMonths % 12 === 0 ? `${years}` : `${years}+`;
  }

  return {
    expValue,
    companiesValue: new Set(jobs.map(job => job.company)).size
  };
}


// FORMAT TANGGAL (UNTUK UI)
export function formatDate(dateStr, language) {
  if (!dateStr) return "";

  const date = new Date(dateStr + "-01");

  return date.toLocaleString(
    language === "IND" ? "id-ID" : "en-US",
    {
      month: "short",
      year: "numeric"
    }
  );
}


// HELPER PLURAL (ENGLISH)
function plural(value, singular, plural) {
  return value === 1 ? singular : plural;
}


// HITUNG DURASI PER JOB
export function calculateJobDuration(job, language) {
  const now = new Date();

  const start = new Date(job.start_date + "-01");
  const end = job.end_date
    ? new Date(job.end_date + "-01")
    : now;

  const totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) + 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  // LABEL MULTI LANGUAGE
  const yearLabel =
    language === "IND"
      ? "tahun"
      : plural(years, "year", "years");

  const monthLabel =
    language === "IND"
      ? "bulan"
      : plural(months, "month", "months");

  // FORMAT OUTPUT
  if (years === 0) {
    return `${months} ${monthLabel}`;
  }

  if (months === 0) {
    return `${years} ${yearLabel}`;
  }

  return `${years} ${yearLabel} ${months} ${monthLabel}`;
}


// SORT JOB TERBARU DI ATAS (OPSIONAL)
export function sortJobs(jobs) {
  return [...jobs].sort((a, b) => {
    // job aktif di atas
    if (!a.end_date && b.end_date) return -1;
    if (a.end_date && !b.end_date) return 1;

    // urut dari start_date terbaru
    return b.start_date.localeCompare(a.start_date);
  });
}


// GABUNGKAN JABATAN DI PERUSAHAAN YANG SAMA (SEPERTI LINKEDIN)
export function groupJobsByCompany(sortedJobs) {
  const groups = [];
  const index = {};

  sortedJobs.forEach(job => {
    if (index[job.company] === undefined) {
      index[job.company] = groups.length;
      groups.push({ company: job.company, roles: [] });
    }
    groups[index[job.company]].roles.push(job);
  });

  return groups.map(group => {
    const starts = group.roles.map(r => r.start_date).sort();
    const isCurrent = group.roles.some(r => !r.end_date);
    const ends = group.roles.map(r => r.end_date).filter(Boolean).sort();

    return {
      ...group,
      start_date: starts[0],
      end_date: isCurrent ? "" : ends[ends.length - 1]
    };
  });
}
