import portfolio from "@/config/portfolio";

/** "01", "02", … from a zero-based index */
export const itemNumber = (index) => String(index + 1).padStart(2, "0");

/** Whole years elapsed since a "YYYY-MM" date */
export const yearsSince = (yyyyMm, now = new Date()) => {
  const [year, month] = yyyyMm.split("-").map(Number);
  const months =
    (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return Math.max(0, Math.floor(months / 12));
};

export const experienceYears = () => yearsSince(portfolio.profile.careerStart);

const autoValues = {
  experienceYears,
  certificatesCount: () => portfolio.certificates.length,
};

/** Stats with every `auto` entry resolved to a number */
export const getStats = () =>
  portfolio.stats.map(({ auto, value, ...rest }) => ({
    ...rest,
    value: auto ? autoValues[auto]() : value,
  }));

/** Rows for the "About Me" tab */
export const getAboutInfo = () => {
  const { profile, about } = portfolio;
  return [
    { label: "Name", value: profile.name },
    { label: "Experience", value: `${experienceYears()}+ Years` },
    { label: "Nationality", value: profile.nationality },
    { label: "Languages", value: profile.languages },
    ...about.extraInfo,
  ];
};

export default portfolio;
