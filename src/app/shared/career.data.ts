export type CareerLandmark = 'factory' | 'office' | 'tall-office' | 'truck' | 'tower';

export interface CareerStop {
  role: string;
  company: string;
  location: string;
  period: string;
  /** Taken from the CV so the figures never drift from it. */
  duration: string;
  note: string;
  /** Building drawn at this stop; the two Anaks roles grow from one office to a taller one. */
  landmark: CareerLandmark;
  current?: boolean;
}

/* Oldest first: the section reads as a path that arrives at the present role. */
export const CAREER_STOPS: readonly CareerStop[] = [
  {
    role: 'Software Engineer',
    company: 'APRA Engineering',
    location: 'Bursa',
    period: 'Jul 2018 — Aug 2020',
    duration: '2 yrs 2 mos',
    note: 'Production tracking and traceability for automotive plants.',
    landmark: 'factory'
  },
  {
    role: 'Senior Software Engineer',
    company: 'Anaks R&D',
    location: 'Bursa',
    period: 'Sep 2020 — Aug 2021',
    duration: '1 yr',
    note: 'ERP systems and IoT apps for industrial customers.',
    landmark: 'office'
  },
  {
    role: 'Technical Lead',
    company: 'Anaks R&D',
    location: 'Bursa',
    period: 'Aug 2021 — Dec 2024',
    duration: '3 yrs 5 mos',
    note: 'Led OriginZero, an open-source low-code platform.',
    landmark: 'tall-office'
  },
  {
    role: 'Senior Software Engineer',
    company: 'Borusan Logistics',
    location: 'İstanbul',
    period: 'Dec 2024 — Apr 2026',
    duration: '1 yr 5 mos',
    note: 'Auction and Contract domains on a 10+ service platform.',
    landmark: 'truck'
  },
  {
    role: 'Senior Software Engineer',
    company: 'TAV Technologies',
    location: 'İstanbul',
    period: 'Jun 2026 — Present',
    duration: 'current role',
    note: 'Building Treva on a 40+ service microservices platform.',
    landmark: 'tower',
    current: true
  }
];

/** True when this stop continues at the same company as the one before it. */
export function continuesCompany(index: number): boolean {
  return index > 0 && CAREER_STOPS[index - 1].company === CAREER_STOPS[index].company;
}
