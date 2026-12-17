/** Content keys shared by client sections and server-side SEO code (JSON-LD). */
export const SERVICE_KEYS = ["ortho", "spine", "sports", "neuro", "postop", "geriatric", "pediatric", "home"] as const;
export const FAQ_COUNT = 6;

export interface DoctorExperience {
  /** Locale key for the title; `<key>Place`, `<key>Period` and `<key>Text` are read alongside it. */
  key: string;
  /** Tag keys shown as chips, e.g. departments covered. */
  tags?: string[];
  hasPeriod?: boolean;
}

export interface Doctor {
  /** Key under `team.doctors` in the locale files. */
  id: string;
  /** Photo in /public; without one, the card shows the clinic emblem. */
  photo?: string;
  /** Short highlight keys shown under the name, e.g. h1, h2. */
  highlights: string[];
  /** Hospital / clinical experience, newest first. */
  experience: DoctorExperience[];
  /** Qualification keys (each has a matching `<key>Detail`), e.g. q1, q2. */
  quals: string[];
  /** Area-of-focus keys, e.g. i1, i2. */
  interests: string[];
  /** University, for search-engine data (JSON-LD alumniOf). */
  alumniOf?: string;
  /** Details not filled in yet: left out of search-engine data. */
  placeholder?: boolean;
  /** Not shown on the site. Remove this flag to show the doctor again. */
  hidden?: boolean;
}

export const DOCTORS: Doctor[] = [
  {
    id: "shyam",
    photo: "/images/dr-shyam-kumar.jpg",
    highlights: ["h1", "h2", "h3"],
    experience: [
      { key: "e1", tags: ["e1t1", "e1t2", "e1t3", "e1t4", "e1t5", "e1t6"] },
      { key: "e2" },
      { key: "e3" },
    ],
    quals: ["q1", "q2"],
    interests: ["i1", "i2", "i3", "i4", "i5", "i6"],
    alumniOf: "AryaBhatta Knowledge University",
  },
  // Hidden for now. To show: fill in team.doctors.doctor2 in both locale files, add a photo, then remove `hidden` and `placeholder`.
  { id: "doctor2", highlights: [], experience: [], quals: [], interests: [], placeholder: true, hidden: true },
];

/** Doctors shown on the site. */
export const VISIBLE_DOCTORS = DOCTORS.filter((d) => !d.hidden);
