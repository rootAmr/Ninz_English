/** Kontrak sumber editorial. Validator build memeriksa data JSON saat dijalankan. */
interface EditorialRecord {
  id: string;
  status: 'draft' | 'approved';
}
interface Program extends EditorialRecord {
  name: string;
  description: string;
  kind: 'course' | 'mentoring';
  delivery: string;
  schedule: string;
}
interface CoursePackage extends EditorialRecord {
  name: string;
  programId: string;
  price: number;
  currency: 'IDR';
  meetings: number;
}
interface Promotion extends EditorialRecord {
  packageId: string;
  price: number;
  start: string | null;
  end: string | null;
  timeZone: string | null;
}
interface Benefit extends EditorialRecord {
  name: string;
  programIds: string[];
  packageIds: string[];
}
interface Tutor extends EditorialRecord {
  name: string;
  role: string;
  programIds: string[];
}
interface Contact extends EditorialRecord {
  label: string;
  url: string;
  verified: boolean;
}
interface FAQ extends EditorialRecord {
  question: string;
  answer: string;
  order: number;
}
export interface Catalog {
  profileDetails: (EditorialRecord & {tutorId: string; kind: 'bio' | 'achievement' | 'photo'; value: string})[];
  programs: Program[];
  packages: CoursePackage[];
  promos: Promotion[];
  benefits: Benefit[];
  tutors: Tutor[];
  contacts: Contact[];
  faq: FAQ[];
  about: (EditorialRecord & {text: string})[];
}
