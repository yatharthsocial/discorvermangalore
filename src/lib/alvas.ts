// Verified facts about Alva's Education Foundation, used by the /alvas-school hub, the home page spotlight,
// the footer and the article call-out. Every figure has a source; when a new result comes out, update it here
// (with its source) and bump `reviewed`.

export const alvas = {
  name: "Alva's Education Foundation",
  shortName: "Alva's School",
  founder: "Dr. M. Mohan Alva",
  foundingYear: 1995,
  campus: "Vidyagiri campus",
  town: "Moodbidri",
  address: {
    streetAddress: "Vidyagiri",
    addressLocality: "Moodubidire",
    addressRegion: "Karnataka",
    postalCode: "574227",
    addressCountry: "IN",
  },
  telephone: "+91-8258-238104",
  email: "info@alvas.org",
  distanceFromMangaluru: "about 35 km",
  reviewed: "2026-12-24",
  websites: {
    foundation: "https://alvas.org",
    schools: "https://alvasschools.com",
    centralSchool: "https://alvascentralschool.com",
    centralSchoolFacilities: "https://alvascentralschool.com/facilities/",
    englishHighSchool: "https://alvasschools.com/alvas-english-medium-high-school/",
    scholarship: "https://scholarship.alvas.org",
    medicalCollege: "https://www.aimsarc.org/",
    nudisiriRegistration: "https://nudisiri.alvas.org/#portal",
  },
} as const;

export type Source = { label: string; url: string };

export type Stat = {
  value: string;
  label: string;
  detail: string;
  source: Source;
};

// Headline 2026 results and achievements, each checked against the linked report.
export const results2026: Stat[] = [
  {
    value: "100%",
    label: "SSLC 2026",
    detail:
      "Alva's High School, Moodbidri: 100% pass. 75 students scored above 600/625 and 184 above 90%. Topper Sadhvi P V scored 622.",
    source: {
      label: "Vartha Bharati, 23 Apr 2026",
      url: "https://www.varthabharati.in/dakshinakannada/-100--2126748",
    },
  },
  {
    value: "6 years",
    label: "100% in CBSE Class 10",
    detail:
      "Alva's CBSE school: 100% for the sixth year in a row. 46 students scored above 95% and 116 above 90%. Topper Anagha Umeshrao scored 99.2%.",
    source: {
      label: "Pingara, 16 Apr 2026",
      url: "https://pingara.com/kannada-news/alvas-cbse-result-2026/",
    },
  },
  {
    value: "600/600",
    label: "State first in II PUC Commerce",
    detail:
      "Disha of Alva's College, Moodbidri, scored a perfect 600 out of 600 to top Karnataka in Commerce in II PUC 2026.",
    source: {
      label: "Daijiworld, 9 Apr 2026",
      url: "https://www.daijiworld.com/news/newsDisplay?newsID=1311438",
    },
  },
  {
    value: "653",
    label: "Top NEET 2026 score",
    detail:
      "Sooryakanth Patil of Alva's PU College scored 653 in NEET 2026. 21 students scored above the 99th percentile and 10 above 600.",
    source: {
      label: "Pingara, 18 Jul 2026",
      url: "https://pingara.com/kannada-news/neet-2026-exam-results-unprecedented-achievement-by-alvas-students/",
    },
  },
  {
    value: "26 medals",
    label: "State U-17 athletics champions",
    detail:
      "Alva's School won the overall title at the 2026 State U-17 Athletics Championship in Bengaluru: 11 gold, 8 silver and 7 bronze. 12 athletes qualified for nationals.",
    source: {
      label: "Pingara, 6 Nov 2026",
      url: "https://pingara.com/kannada-news/26-medals-for-alvas-school-12-athletes-qualify-for-national-level/",
    },
  },
  {
    value: "11 medals",
    label: "State PU girls' athletics",
    detail:
      "Alva's PU College girls won 5 gold, 2 silver and 4 bronze at the state-level PU girls' athletics meet in Vijayapura on 14–15 December 2026. Eight athletes qualified for nationals.",
    source: {
      label: "Udayavani, 17 Dec 2026",
      url: "https://udayavani.com/karnataka/alvas-college-wins-11-medals-at-state-level-girls-athletics-meet-222450?lang=en",
    },
  },
  {
    value: "150",
    label: "New MBBS seats",
    detail:
      "Alva's Institute of Medical Sciences and Research Centre received NMC approval for 150 MBBS seats from 2026–27, on the Moodbidri campus.",
    source: {
      label: "Udayavani, 16 Jul 2026",
      url: "https://udayavani.com/karnataka/alvas-medical-college-gets-nmc-approval-for-150-mbbs-seats-from-2026-27-209832?lang=en",
    },
  },
];

export type School = {
  name: string;
  board: string;
  medium: string;
  hostel: string;
  note: string;
  website?: string;
};

export const schools: School[] = [
  {
    name: "Alva's Central School",
    board: "CBSE (affiliation 830919)",
    medium: "English",
    hostel: "Separate hostels for boys and girls, with full-time wardens",
    note: "100% in CBSE Class 10 for six years in a row",
    website: alvas.websites.centralSchool,
  },
  {
    name: "Alva's English Medium High School",
    board: "Karnataka State (SSLC)",
    medium: "English",
    hostel: "Separate hostels for boys and girls",
    note: "100% SSLC 2026, 75 students above 600/625",
    website: alvas.websites.englishHighSchool,
  },
  {
    name: "Alva's Kannada Medium School",
    board: "Karnataka State (SSLC)",
    medium: "Kannada",
    hostel: "Free hostel and food for students selected under the Adoption Scheme",
    note: "750+ students in Classes 6–10 study with free tuition, hostel, food and books",
    website: alvas.websites.scholarship,
  },
  {
    name: "Alva's English Medium Higher Primary School",
    board: "Karnataka State",
    medium: "English",
    hostel: "Ask the school office",
    note: "Primary classes on the same campus",
    website: alvas.websites.schools,
  },
  {
    name: "Alva's Kindergarten",
    board: "Pre-primary",
    medium: "English",
    hostel: "Day school",
    note: "Early years education",
    website: alvas.websites.schools,
  },
  {
    name: "Alva's Special School",
    board: "Special education",
    medium: "",
    hostel: "School transport to and from home",
    note: "Free education for children with intellectual disabilities, since 2008",
    website: alvas.websites.foundation,
  },
];

// Free education at Alva's Kannada Medium School.
export const freeEducation = {
  students: "750+",
  applicants2026: "23,141",
  text: "More than 750 children in Classes 6 to 10 at Alva's Kannada Medium School study with free tuition, hostel, food and textbooks. For 2026–27, 23,141 students from across Karnataka applied. Selection is by an entrance test, a written round and an interview. Sports and cultural achievers have separate selection camps.",
  source: {
    label: "Vartha Bharati, 22 Feb 2026",
    url: "https://www.varthabharati.in/dakshinakannada/--2116029",
  },
};

// Hostel facts, from alvascentralschool.com/facilities and alvas.org/aef.
export const hostelFacts: { title: string; text: string; source: Source }[] = [
  {
    title: "Separate hostels for boys and girls",
    text: "Boys and girls stay in separate hostels, each run by full-time wardens.",
    source: { label: "Alva's Central School", url: alvas.websites.centralSchoolFacilities },
  },
  {
    title: "Discipline, food and transport",
    text: "The school says its hostels provide discipline, wholesome food and conveyance. Parents do not stay with their children.",
    source: { label: "Alva's Central School", url: alvas.websites.centralSchoolFacilities },
  },
  {
    title: "A campus built for 24-hour learning",
    text: "Dr. M. Mohan Alva built the campus around a hostel system so students can learn, train and practise on campus around the clock.",
    source: { label: "Alva's Education Foundation", url: "https://alvas.org/aef/" },
  },
  {
    title: "Study support in the evenings",
    text: "Students get counselling, coaching, IIT classes and remedial classes, along with labs, a library and an activity room.",
    source: { label: "Alva's Central School", url: alvas.websites.centralSchoolFacilities },
  },
  {
    title: "Sport on the doorstep",
    text: "Students train on campus with Alva's coaches. The Ekalavya sports programme has trained more than 8,000 students with over 45 coaches.",
    source: { label: "Alva's Education Foundation", url: "https://alvas.org/aef/" },
  },
  {
    title: "Safe campus",
    text: "The school lists CCTV across campus, school buses and a supervised daily routine.",
    source: { label: "Alva's Central School", url: alvas.websites.centralSchoolFacilities },
  },
];

// Latest news and dates, newest first. Shown in the "What's new" block on /alvas-school.
export const latestUpdates: { date: string; label: string; title: string; text: string; href: string }[] = [
  {
    date: "2026-12-24",
    label: "Dec 2026",
    title: "11 medals at the state PU athletics meet, 8 to nationals",
    text: "Alva's PU College girls won 5 gold, 2 silver and 4 bronze in Vijayapura on 14–15 December. Hostel athletes train on campus with Alva's coaches; see our guide to the best school with hostel in Karnataka.",
    href: "/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri",
  },
  {
    date: "2026-12-23",
    label: "8 Jan 2027",
    title: "Alva's Central School student to preside over Vidyarthisiri 2027",
    text: "Vishnupriya of Alva's Central School chairs the students' conference on 8 January; T S Nagabharana inaugurates. Nudisiri–Virasat delegate registration is open at nudisiri.alvas.org (Rs 500 for five days, food and stay included).",
    href: "/blog/alvas-vidyarthisiri-2027-nudisiri-registration-awards",
  },
  {
    date: "2026-12-21",
    label: "21 Dec 2026",
    title: "Admissions for 2027–28: how to apply",
    text: "A step-by-step guide to applying to Alva's Central School (CBSE), Alva's English Medium High School (SSLC) and the free Adoption Scheme, with hostel tips and documents to keep ready.",
    href: "/blog/alvas-school-admission-2027-28-how-to-apply",
  },
  {
    date: "2026-12-21",
    label: "6–10 Jan 2027",
    title: "Alva's Nudisiri–Virasat 2027 in Moodbidri",
    text: "The 31st Virasat and 17th Nudisiri, on the theme 'Kannada Manasu, Bhavishyada Kanasu'. Vidyarthisiri is on 8 January and Yuvasiri on 9 January. It is a good time for parents to visit the campus.",
    href: "/blog/alvas-nudisiri-virasat-2027-moodbidri-guide",
  },
  {
    date: "2026-11-06",
    label: "Nov 2026",
    title: "State U-17 athletics champions",
    text: "Alva's School won the overall title in Bengaluru with 26 medals (11 gold, 8 silver, 7 bronze). 12 athletes qualified for nationals.",
    href: "/blog/alvas-school-results-2026-sslc-cbse-puc-neet",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Which is the best school with hostel in Karnataka?",
    answer:
      "There is no official ranking of schools in Karnataka. Alva's Education Foundation in Moodbidri, about 35 km from Mangaluru, is one of the best-known residential school campuses in the state. It has separate hostels for boys and girls, 100% SSLC and CBSE Class 10 results in 2026, and state-level sports titles.",
  },
  {
    question: "Does Alva's School have a hostel?",
    answer:
      "Yes. Alva's has separate hostels for boys and girls with full-time wardens, food and transport on its Vidyagiri campus in Moodbidri. The hostels serve Alva's Central School (CBSE), Alva's English Medium High School (SSLC) and students on the free Adoption Scheme.",
  },
  {
    question: "What were Alva's School results in 2026?",
    answer:
      "In 2026, Alva's High School recorded a 100% SSLC result, with 75 students scoring above 600 out of 625. Alva's CBSE school recorded 100% in Class 10 for the sixth year in a row, with 46 students above 95%. Disha of Alva's College topped Karnataka in II PUC Commerce with 600/600.",
  },
  {
    question: "Is Alva's Central School CBSE?",
    answer:
      "Yes. Alva's Central School in Moodbidri is affiliated to CBSE, New Delhi (affiliation number 830919) and has hostels for boys and girls.",
  },
  {
    question: "Does Alva's give free education?",
    answer:
      "Yes. At Alva's Kannada Medium School, more than 750 children in Classes 6 to 10 study with free tuition, hostel, food and textbooks under the Adoption Scheme. Students are selected by entrance test, and 23,141 applied for 2026–27. Talented sports and cultural students are also supported.",
  },
  {
    question: "Where is Alva's School and how far is it from Mangalore?",
    answer:
      "Alva's School is on the Vidyagiri campus of Alva's Education Foundation, Moodubidire, Dakshina Kannada, Karnataka 574227. That is about 35 km north-east of Mangaluru, roughly an hour by road.",
  },
  {
    question: "How do I apply for admission to Alva's School for 2027–28?",
    answer:
      "Apply through the official websites: alvascentralschool.com for CBSE, alvasschools.com for the English Medium High School and scholarship.alvas.org for the free Adoption Scheme. Ask for a hostel place on the application. You can also call the Alva's Education Foundation office on 08258-238104. Our step-by-step admission guide for 2027–28 covers documents and selection.",
  },
  {
    question: "Do I need a recommendation for Alva's free education?",
    answer:
      "No. Alva's Education Foundation says no influence or recommendation is needed. Students for the free Adoption Scheme are selected on merit, through an entrance test, a written round and an interview.",
  },
  {
    question: "When is Alva's Nudisiri–Virasat 2027?",
    answer:
      "Alva's Nudisiri–Virasat 2027 runs from 6 to 10 January 2027 in Moodbidri. It is the 31st Virasat and 17th Nudisiri, on the theme 'Kannada Manasu, Bhavishyada Kanasu'. Alva's Vidyarthisiri, the students' festival, is on 8 January.",
  },
  {
    question: "How do I register for Alva's Nudisiri–Virasat 2027?",
    answer:
      "Register as a delegate at nudisiri.alvas.org. The fee is Rs 500 and covers food and accommodation for all five days, 6 to 10 January 2027. The festival is also open to the public. Vishnupriya, a student of Alva's Central School, presides over Alva's Vidyarthisiri on 8 January.",
  },
  {
    question: "Who founded Alva's Education Foundation?",
    answer:
      "Alva's Education Foundation was founded by Dr. M. Mohan Alva. It became an education foundation in 1995 and now runs institutions from kindergarten to medical, engineering and ayurveda colleges in Moodbidri.",
  },
];
