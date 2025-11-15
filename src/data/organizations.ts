export interface Organization {
  id: string;
  name: string;
  description: string;
  category: string;
  academicField: string[];
  focusType: string;
  size: string;
  interests: string[];
  meetingTime: string[];
  image: string;
}

export const organizations: Organization[] = [
  {
    id: "org1",
    name: "180 Degrees Consulting",
    description: "The University of Texas at Dallas branch of 180 Degrees Consulting was founded in Fall 2018. We began as a handful of students wanting to make an impact in our local community. Now, we are an organization of dozens of students working with leading non-profits and social ventures at the local, national, and international level.",
    category: "Career/Professional",
    academicField: ["Business and Finance"],
    focusType: "Balanced",
    size: "Medium",
    interests: ["Technology and Innovation", "Community Service and Volunteering", "Entrepreneurship and Business"],
    meetingTime: ["Weekday Evenings", "Weekends"],
    image: "/orgs/180degrees.jpg"
  },
  {
    id: "org2",
    name: "Aaja Nachle",
    description: "To host one of the biggest BollyFusion Dance competitions in the North Texas Area. To promote Indian culture and heritage through dance and music. To provide a platform for students to showcase their talent and creativity.",
    category: "Social",
    academicField: ["Arts and Humanities", "Business and Finance", "Engineering", "Natural Science and Math", "Social Sciences"],
    focusType: "Social",
    size: "Large",
    interests: ["Cultural and Identity Groups", "Arts and Music"],
    meetingTime: ["Weekday Evenings", "Weekends", "Flexible - Any time works"],
    image: "/orgs/aaja.jpg"
  },
  {
    id: "org3",
    name: "200 percent",
    description: "The purpose of 200percent, as a K-pop performance group, is to provide the students of UT Dallas with the opportunity to participate in learning and performing various K-pop dances. Our covers are filmed and uploaded onto our YouTube channel.",
    category: "Social",
    academicField: ["Arts and Humanities", "Business and Finance", "Engineering", "Natural Science and Math", "Social Sciences"],
    focusType: "Social",
    size: "Medium",
    interests: ["Cultural and Identity Groups", "Arts and Music"],
    meetingTime: ["Weekday Evenings", "Flexible - Any time works"],
    image: "/orgs/200percent.jpg"
  },
  {
    id: "org4",
    name: "Student Union & Activities Advisory Board (SUAAB)",
    description: "A student programming board that offers a variety of engaging and innovative events that promote student participation and a sense of belonging within the UTD Community to enhance student life.",
    category: "Social",
    academicField: ["Arts and Humanities", "Business and Finance", "Engineering", "Natural Science and Math", "Social Sciences"],
    focusType: "Social",
    size: "Large",
    interests: ["Community Service and Volunteering", "Cultural and Identity Groups"],
    meetingTime: ["Flexible - Any time works"],
    image: "/orgs/suaab2.jpg"
  },
  {
    id: "org5",
    name: "American Institute of Aeronautics and Astronautics (AIAA)",
    description: "The American Institute of Aeronautics and Astronautics provides students with aerospace workshops, projects, and mentorships.",
    category: "Academic",
    academicField: ["Engineering", "Natural Science and Math"],
    focusType: "Academic",
    size: "Small",
    interests: ["Technology and Innovation"],
    meetingTime: ["Weekday Evenings"],
    image: "/orgs/AIAA.jpg"
  },
  {
    id: "org6",
    name: "Accessible Prosthetics Initiative",
    description: "Our mission is to increase access to prosthetic technologies and care. We emphasize serving populations who do not have access to care through other avenues. API tackles this goal in a holistic manner through community outreach, accessible device design, and educational initiatives.",
    category: "Academic",
    academicField: ["Business and Finance", "Engineering"],
    focusType: "Academic",
    size: "Medium",
    interests: ["Entrepreneurship and Business", "Technology and Innovation", "Community Service and Volunteering"],
    meetingTime: ["Weekday Evenings", "Flexible - Any time works"],
    image: "/orgs/API.jpg"
  },
  {
    id: "org7",
    name: "Arab Student Association",
    description: "Our organization aims to unite and serve the Arab community on campus while educating the UTD student body about the Arab culture. We will serve and accommodate to all students, Arab and non-Arab alike, promote Arab culture and heritage, adding diversity to the UTD community.",
    category: "Cultural",
    academicField: ["Social Sciences", "Arts and Humanities"],
    focusType: "Social",
    size: "Small",
    interests: ["Cultural and Identity Groups"],
    meetingTime: ["Weekday Evenings", "Flexible - Any time works"],
    image: "/orgs/ASA.jpg"
  },
  {
    id: "org8",
    name: "Advancements in Modern Medicine (AMED)",
    description: "AMED's mission is to enlighten college students about modern medical advancements by providing leadership and support for those on the pre-health journey. AMED is an educational and academic organization at UTD with the purpose to explore the future of technological and pharmaceutical advancements in medicine.",
    category: "Academic",
    academicField: ["Natural Science and Math", "Engineering"],
    focusType: "Academic",
    size: "Small",
    interests: ["Community Service and Volunteering", "Technology and Innovation"],
    meetingTime: ["Weekday Afternoons", "Weekday Evenings", "Flexible - Any time works"],
    image: "/orgs/AMED.jpg"
  },
  {
    id: "org9",
    name: "Amazon Web Services UTD Student Club",
    description: "The purpose of this organization is to study and understand the cloud technologies, specifically AWS, by providing a platform for workshops, lectures, and competitions.",
    category: "Academic",
    academicField: ["Natural Science and Math", "Engineering"],
    focusType: "Academic",
    size: "Small",
    interests: ["Technology and Innovation", "Entrepreneurship and Business"],
    meetingTime: ["Weekday Evenings"],
    image: "/orgs/AWS.jpg"
  },
  {
    id: "org10",
    name: "Anim3",
    description: "We at A3 are the official anime club of UT Dallas. We welcome all UTD students, staff, alumni, or acquaintances of the aforementioned groups. Although anyone can watch anime in the comfort of their own homes, watching with others is also a great way to enjoy shows!",
    category: "Social",
    academicField: ["Arts and Humanities", "Business and Finance", "Engineering", "Natural Science and Math", "Social Sciences"],
    focusType: "Social",
    size: "Small",
    interests: ["Cultural and Identity Groups", "Arts and Music"],
    meetingTime: ["Flexible - Any time works"],
    image: "/orgs/anim3.jpg"
  },
];