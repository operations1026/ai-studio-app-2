export interface FestivalInfo {
  id: string;
  name: string;
  greeting: string;
  colors: string[];
}

const FIXED_FESTIVALS: Record<string, (year: number) => FestivalInfo> = {
  '01-01': (year) => ({
    id: 'new-year',
    name: 'New Year',
    greeting: `Happy New Year ${year}`,
    colors: ['#FACC15', '#38BDF8', '#FB7185', '#FFFFFF', '#F97316'],
  }),
  '01-13': () => ({
    id: 'lohri',
    name: 'Lohri',
    greeting: 'Happy Lohri',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FEF08A'],
  }),
  '01-14': () => ({
    id: 'makar-sankranti',
    name: 'Makar Sankranti',
    greeting: 'Happy Makar Sankranti',
    colors: ['#FACC15', '#38BDF8', '#F97316', '#FB7185', '#4ADE80'],
  }),
  '01-26': () => ({
    id: 'republic-day',
    name: 'Republic Day',
    greeting: 'Happy Republic Day',
    colors: ['#FF9933', '#FFFFFF', '#138808', '#60A5FA'],
  }),
  '03-08': () => ({
    id: 'womens-day',
    name: "Women's Day",
    greeting: "Happy Women's Day",
    colors: ['#EC4899', '#A855F7', '#FACC15', '#FFFFFF'],
  }),
  '08-15': () => ({
    id: 'independence-day',
    name: 'Independence Day',
    greeting: 'Happy Independence Day',
    colors: ['#FF9933', '#FFFFFF', '#138808', '#60A5FA'],
  }),
  '10-02': () => ({
    id: 'gandhi-jayanti',
    name: 'Gandhi Jayanti',
    greeting: 'Happy Gandhi Jayanti',
    colors: ['#FF9933', '#FFFFFF', '#138808'],
  }),
  '11-14': () => ({
    id: 'childrens-day',
    name: "Children's Day",
    greeting: "Happy Children's Day",
    colors: ['#38BDF8', '#FACC15', '#FB7185', '#4ADE80'],
  }),
  '12-25': () => ({
    id: 'christmas',
    name: 'Christmas',
    greeting: 'Merry Christmas',
    colors: ['#EF4444', '#22C55E', '#FACC15', '#FFFFFF'],
  }),
  '12-31': () => ({
    id: 'new-years-eve',
    name: "New Year's Eve",
    greeting: "Happy New Year's Eve",
    colors: ['#FACC15', '#F97316', '#FB7185', '#38BDF8', '#FFFFFF'],
  }),
};

// Verified lunar festival dates (YYYY-MM-DD)
const DATED_FESTIVALS: Record<string, FestivalInfo> = {
  // 2026
  '2026-10-20': {
    id: 'dussehra-2026',
    name: 'Dussehra',
    greeting: 'Happy Dussehra',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FFFFFF'],
  },
  '2026-11-06': {
    id: 'dhanteras-2026',
    name: 'Dhanteras',
    greeting: 'Happy Dhanteras',
    colors: ['#FACC15', '#F59E0B', '#FDE047', '#FFFFFF'],
  },
  '2026-11-08': {
    id: 'diwali-2026',
    name: 'Diwali',
    greeting: 'Happy Diwali',
    colors: ['#FACC15', '#F97316', '#EF4444', '#38BDF8', '#FFFFFF'],
  },
  '2026-11-10': {
    id: 'bhai-dooj-2026',
    name: 'Bhai Dooj',
    greeting: 'Happy Bhai Dooj',
    colors: ['#FB7185', '#FACC15', '#F97316', '#FFFFFF'],
  },
  '2026-11-15': {
    id: 'chhath-2026',
    name: 'Chhath Puja',
    greeting: 'Happy Chhath Puja',
    colors: ['#F97316', '#FACC15', '#FEF08A', '#FB7185'],
  },
  '2026-11-24': {
    id: 'guru-nanak-2026',
    name: 'Guru Nanak Jayanti',
    greeting: 'Happy Guru Nanak Jayanti',
    colors: ['#F59E0B', '#FACC15', '#FFFFFF', '#38BDF8'],
  },

  // 2027 (verified)
  '2027-03-06': {
    id: 'shivratri-2027',
    name: 'Maha Shivratri',
    greeting: 'Happy Maha Shivratri',
    colors: ['#38BDF8', '#818CF8', '#FACC15', '#FFFFFF'],
  },
  '2027-03-10': {
    id: 'eid-fitr-2027',
    name: 'Eid ul-Fitr',
    greeting: 'Eid Mubarak',
    colors: ['#34D399', '#FACC15', '#FFFFFF', '#38BDF8'],
  },
  '2027-03-21': {
    id: 'holika-2027',
    name: 'Holika Dahan',
    greeting: 'Happy Holika Dahan',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FB7185'],
  },
  '2027-03-22': {
    id: 'holi-2027',
    name: 'Holi',
    greeting: 'Happy Holi',
    colors: ['#EC4899', '#FACC15', '#38BDF8', '#4ADE80', '#A855F7'],
  },
  '2027-04-15': {
    id: 'ram-navami-2027',
    name: 'Ram Navami',
    greeting: 'Happy Ram Navami',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FFFFFF'],
  },
  '2027-05-17': {
    id: 'eid-adha-2027',
    name: 'Eid al-Adha',
    greeting: 'Eid Mubarak',
    colors: ['#34D399', '#FACC15', '#FFFFFF', '#38BDF8'],
  },
  '2027-08-17': {
    id: 'rakhi-2027',
    name: 'Raksha Bandhan',
    greeting: 'Happy Raksha Bandhan',
    colors: ['#FB7185', '#FACC15', '#C084FC', '#FFFFFF'],
  },
  '2027-08-25': {
    id: 'janmashtami-2027',
    name: 'Janmashtami',
    greeting: 'Happy Janmashtami',
    colors: ['#38BDF8', '#FACC15', '#818CF8', '#FFFFFF'],
  },
  '2027-09-04': {
    id: 'ganesh-chaturthi-2027',
    name: 'Ganesh Chaturthi',
    greeting: 'Happy Ganesh Chaturthi',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FFFFFF'],
  },
  '2027-10-09': {
    id: 'dussehra-2027',
    name: 'Dussehra',
    greeting: 'Happy Dussehra',
    colors: ['#F97316', '#FACC15', '#EF4444', '#FFFFFF'],
  },
  '2027-10-28': {
    id: 'dhanteras-2027',
    name: 'Dhanteras',
    greeting: 'Happy Dhanteras',
    colors: ['#FACC15', '#F59E0B', '#FEF08A', '#FFFFFF'],
  },
  '2027-10-29': {
    id: 'diwali-2027',
    name: 'Diwali',
    greeting: 'Happy Diwali',
    colors: ['#FACC15', '#F97316', '#EF4444', '#38BDF8', '#FFFFFF'],
  },
  '2027-10-31': {
    id: 'bhai-dooj-2027',
    name: 'Bhai Dooj',
    greeting: 'Happy Bhai Dooj',
    colors: ['#FB7185', '#FACC15', '#F97316', '#FFFFFF'],
  },
  '2027-11-04': {
    id: 'chhath-2027',
    name: 'Chhath Puja',
    greeting: 'Happy Chhath Puja',
    colors: ['#F97316', '#FACC15', '#FEF08A', '#FB7185'],
  },
  '2027-11-14': {
    id: 'guru-nanak-2027',
    name: 'Guru Nanak Jayanti',
    greeting: 'Happy Guru Nanak Jayanti',
    colors: ['#F59E0B', '#FACC15', '#FFFFFF', '#38BDF8'],
  },
};

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function getActiveFestival(date: Date): FestivalInfo | null {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());

  const fullKey = `${year}-${month}-${day}`;
  if (DATED_FESTIVALS[fullKey]) {
    return DATED_FESTIVALS[fullKey];
  }

  const fixedKey = `${month}-${day}`;
  const fixedFactory = FIXED_FESTIVALS[fixedKey];
  if (fixedFactory) {
    return fixedFactory(year);
  }

  return null;
}
