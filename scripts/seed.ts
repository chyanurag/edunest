import dotenv from "dotenv";
import { Pool } from "pg";
import { getPgPoolConfig } from "../src/lib/pg-config";

// Loads .env.local and .env for local runs WITHOUT overriding DATABASE_URL passed on the CLI.
// Example for hosted DB: DATABASE_URL="postgresql://..." npm run seed
dotenv.config({ path: [".env.local", ".env"] });

const pool = new Pool(getPgPoolConfig());

type CitySeed = { name: string; lat: number; lon: number; std: string };
type StateSeed = { state: string; region: string; cities: CitySeed[] };

const states: StateSeed[] = [
  { state: "Uttarakhand", region: "North", cities: [
    { name: "Dehradun", lat: 30.3165, lon: 78.0322, std: "135" },
    { name: "Mussoorie", lat: 30.4598, lon: 78.0644, std: "136" },
    { name: "Nainital", lat: 29.3803, lon: 79.4635, std: "5942" },
    { name: "Roorkee", lat: 29.8543, lon: 77.8880, std: "1332" },
  ]},
  { state: "Himachal Pradesh", region: "North", cities: [
    { name: "Shimla", lat: 31.1048, lon: 77.1734, std: "177" },
    { name: "Dharamshala", lat: 32.2190, lon: 76.3234, std: "1892" },
    { name: "Solan", lat: 30.9045, lon: 77.0967, std: "179" },
    { name: "Kasauli", lat: 30.8987, lon: 76.9645, std: "1792" },
    { name: "Dalhousie", lat: 32.5387, lon: 75.9855, std: "1899" },
  ]},
  { state: "Rajasthan", region: "West", cities: [
    { name: "Jaipur", lat: 26.9124, lon: 75.7873, std: "141" },
    { name: "Udaipur", lat: 24.5854, lon: 73.7125, std: "294" },
    { name: "Ajmer", lat: 26.4499, lon: 74.6399, std: "145" },
    { name: "Jodhpur", lat: 26.2389, lon: 73.0243, std: "291" },
    { name: "Mount Abu", lat: 24.5926, lon: 72.7156, std: "2974" },
  ]},
  { state: "Maharashtra", region: "West", cities: [
    { name: "Pune", lat: 18.5204, lon: 73.8567, std: "20" },
    { name: "Mumbai", lat: 19.0760, lon: 72.8777, std: "22" },
    { name: "Nashik", lat: 19.9975, lon: 73.7898, std: "253" },
    { name: "Lonavala", lat: 18.7546, lon: 73.4062, std: "2114" },
    { name: "Nagpur", lat: 21.1458, lon: 79.0882, std: "712" },
  ]},
  { state: "Karnataka", region: "South", cities: [
    { name: "Bengaluru", lat: 12.9716, lon: 77.5946, std: "80" },
    { name: "Mysuru", lat: 12.2958, lon: 76.6394, std: "821" },
    { name: "Mangaluru", lat: 12.9141, lon: 74.8560, std: "824" },
    { name: "Hubballi", lat: 15.3647, lon: 75.1240, std: "836" },
  ]},
  { state: "Tamil Nadu", region: "South", cities: [
    { name: "Ooty", lat: 11.4102, lon: 76.6950, std: "423" },
    { name: "Kodaikanal", lat: 10.2381, lon: 77.4892, std: "4542" },
    { name: "Coimbatore", lat: 11.0168, lon: 76.9558, std: "422" },
    { name: "Chennai", lat: 13.0827, lon: 80.2707, std: "44" },
    { name: "Yercaud", lat: 11.7756, lon: 78.2091, std: "4281" },
    { name: "Madurai", lat: 9.9252, lon: 78.1198, std: "452" },
  ]},
  { state: "Telangana", region: "South", cities: [
    { name: "Hyderabad", lat: 17.3850, lon: 78.4867, std: "40" },
    { name: "Secunderabad", lat: 17.4399, lon: 78.4983, std: "40" },
    { name: "Warangal", lat: 17.9689, lon: 79.5941, std: "870" },
  ]},
  { state: "Kerala", region: "South", cities: [
    { name: "Kochi", lat: 9.9312, lon: 76.2673, std: "484" },
    { name: "Thiruvananthapuram", lat: 8.5241, lon: 76.9366, std: "471" },
    { name: "Kottayam", lat: 9.5916, lon: 76.5222, std: "481" },
    { name: "Kozhikode", lat: 11.2588, lon: 75.7804, std: "495" },
  ]},
  { state: "West Bengal", region: "East", cities: [
    { name: "Kolkata", lat: 22.5726, lon: 88.3639, std: "33" },
    { name: "Darjeeling", lat: 27.0410, lon: 88.2663, std: "354" },
    { name: "Kurseong", lat: 26.8833, lon: 88.2792, std: "354" },
    { name: "Kalimpong", lat: 27.0667, lon: 88.4667, std: "3552" },
  ]},
  { state: "Uttar Pradesh", region: "North", cities: [
    { name: "Lucknow", lat: 26.8467, lon: 80.9462, std: "522" },
    { name: "Varanasi", lat: 25.3176, lon: 82.9739, std: "542" },
    { name: "Meerut", lat: 28.9845, lon: 77.7064, std: "121" },
    { name: "Noida", lat: 28.5355, lon: 77.3910, std: "120" },
    { name: "Agra", lat: 27.1767, lon: 78.0081, std: "562" },
  ]},
  { state: "Haryana", region: "North", cities: [
    { name: "Gurugram", lat: 28.4595, lon: 77.0266, std: "124" },
    { name: "Faridabad", lat: 28.4089, lon: 77.3178, std: "129" },
    { name: "Karnal", lat: 29.6857, lon: 76.9905, std: "184" },
  ]},
  { state: "Punjab", region: "North", cities: [
    { name: "Chandigarh", lat: 30.7333, lon: 76.7794, std: "172" },
    { name: "Amritsar", lat: 31.6340, lon: 74.8723, std: "183" },
    { name: "Patiala", lat: 30.3398, lon: 76.3869, std: "175" },
    { name: "Jalandhar", lat: 31.3260, lon: 75.5762, std: "181" },
  ]},
  { state: "Gujarat", region: "West", cities: [
    { name: "Ahmedabad", lat: 23.0225, lon: 72.5714, std: "79" },
    { name: "Vadodara", lat: 22.3072, lon: 73.1812, std: "265" },
    { name: "Surat", lat: 21.1702, lon: 72.8311, std: "261" },
    { name: "Gandhinagar", lat: 23.2232, lon: 72.6503, std: "79" },
  ]},
  { state: "Madhya Pradesh", region: "Central", cities: [
    { name: "Bhopal", lat: 23.2599, lon: 77.4126, std: "755" },
    { name: "Indore", lat: 22.7196, lon: 75.8577, std: "731" },
    { name: "Gwalior", lat: 26.2183, lon: 78.1828, std: "751" },
    { name: "Jabalpur", lat: 23.1815, lon: 79.9864, std: "761" },
  ]},
  { state: "Odisha", region: "East", cities: [
    { name: "Bhubaneswar", lat: 20.2961, lon: 85.8245, std: "674" },
    { name: "Cuttack", lat: 20.4625, lon: 85.8830, std: "671" },
    { name: "Rourkela", lat: 22.2604, lon: 84.8536, std: "661" },
  ]},
  { state: "Bihar", region: "East", cities: [
    { name: "Patna", lat: 25.5941, lon: 85.1376, std: "612" },
    { name: "Gaya", lat: 24.7914, lon: 85.0002, std: "631" },
  ]},
  { state: "Jharkhand", region: "East", cities: [
    { name: "Ranchi", lat: 23.3441, lon: 85.3096, std: "651" },
    { name: "Hazaribagh", lat: 23.9927, lon: 85.3637, std: "6546" },
    { name: "Jamshedpur", lat: 22.8046, lon: 86.2029, std: "657" },
  ]},
  { state: "Chhattisgarh", region: "Central", cities: [
    { name: "Raipur", lat: 21.2514, lon: 81.6296, std: "771" },
    { name: "Bilaspur", lat: 22.0797, lon: 82.1409, std: "7752" },
  ]},
  { state: "Assam", region: "Northeast", cities: [
    { name: "Guwahati", lat: 26.1445, lon: 91.7362, std: "361" },
    { name: "Jorhat", lat: 26.7509, lon: 94.2037, std: "376" },
    { name: "Dibrugarh", lat: 27.4728, lon: 94.9120, std: "373" },
  ]},
  { state: "Meghalaya", region: "Northeast", cities: [
    { name: "Shillong", lat: 25.5788, lon: 91.8933, std: "364" },
    { name: "Tura", lat: 25.5133, lon: 90.2227, std: "3651" },
  ]},
  { state: "Andhra Pradesh", region: "South", cities: [
    { name: "Visakhapatnam", lat: 17.6868, lon: 83.2185, std: "891" },
    { name: "Vijayawada", lat: 16.5062, lon: 80.6480, std: "866" },
    { name: "Tirupati", lat: 13.6288, lon: 79.4192, std: "877" },
  ]},
  { state: "Goa", region: "West", cities: [
    { name: "Panaji", lat: 15.4909, lon: 73.8278, std: "832" },
    { name: "Margao", lat: 15.2700, lon: 73.9580, std: "832" },
  ]},
];

const prefixes = [
  "Sunrise", "Heritage Valley", "Silver Oak", "Lotus Valley", "Greenfield", "Deodar", "Aravali", "Surya Deep",
  "Vidya Jyoti", "Shikhar", "Sanskriti", "Banyan Tree", "Crescent", "Himalayan", "Nilgiri", "Sahyadri",
  "Bluebells", "Bright Horizon", "Chinar", "Daffodil", "Eklavya", "Gurukulam", "Hope Valley", "Indraprastha",
  "Jnanodaya", "Krishna Valley", "Lakshya", "Manav Kalyan", "Navodaya", "Omkar", "Pragati", "Radiant",
  "Saraswati", "Trident", "Ujjwal", "Vivekananda", "Wisdom", "Yashoda", "Amber Valley", "Bodhi",
  "Chaitanya", "Deepak", "Everest", "Floral", "Ganga", "Hemalaya", "Jyothir", "Kalpataru",
  "Lokmanya", "Maitreyi", "Nalanda", "Ojas", "Prajna", "Rishi", "Saubhagya", "Tejas",
];

const suffixes = ["International School", "Public School", "Vidyalaya"];

const types: Array<"Co-ed" | "Boys" | "Girls"> = ["Co-ed","Co-ed","Co-ed","Co-ed","Co-ed","Co-ed","Boys","Girls","Co-ed","Girls"];
const boardingTypes: Array<"Full Boarding" | "Weekly Boarding" | "Flexible Boarding"> = ["Full Boarding", "Full Boarding", "Full Boarding", "Full Boarding", "Weekly Boarding", "Flexible Boarding"];
const religions = ["Secular (Non-denominational)", "Secular (Non-denominational)", "Secular (Non-denominational)", "Secular (Non-denominational)", "Hindu", "Sikh", "Christian", "Jain", "Hindu", "Muslim"];
const boards = ["CBSE", "CBSE", "CBSE", "ICSE (CISCE)", "ICSE (CISCE)", "IB", "Cambridge IGCSE", "CBSE", "ICSE (CISCE)", "State Board"];

const programPool = [
  "JEE Main & Advanced Coaching", "NEET Preparation", "CUET Preparation", "STEM & Robotics", "Olympiad Training",
  "Cambridge IGCSE", "IB Diploma Programme", "NDA & Defence Exam Prep", "Commerce & Accountancy", "Computer Science & AI",
  "Classical Music & Dance", "Theatre & Dramatics", "MUN & Debate", "Design & Visual Arts", "Yoga & Mindfulness",
  "Environmental Science", "Biotechnology Lab", "Foreign Languages", "Psychology & Life Skills", "Sports Excellence Program",
];
const sportPool = ["Cricket","Football","Hockey","Kabaddi","Basketball","Badminton","Tennis","Athletics","Swimming","Volleyball","Table Tennis","Kho-Kho","Chess","Karate","Skating","Shooting","Horse Riding","Archery"];
const clubPool = ["Debate & MUN","Robotics Club","Quiz Club","Student Council","Literary Club","Bharatanatyam & Kathak","Choir & Orchestra","Coding Club","Math Olympiad Club","Chess Club","Eco Club","Photography Club","School Magazine","Astronomy Club","Community Service (NSS)","Science Club","Drama Club","Art & Pottery Club"];
const facilityPool = ["Science Laboratories","Computer & Robotics Labs","Library & Reading Room","Indoor Sports Complex","Auditorium","Swimming Pool","Cricket Ground","Football & Hockey Turf","Basketball & Tennis Courts","Supervised Dormitories","Sickbay & Medical Centre","Nutritious Dining Hall","Yoga & Meditation Hall","Music & Dance Studios","Art & Craft Rooms","Amphitheatre","Playground & Activity Park"];
const languagePool = ["Hindi","Sanskrit","French","German","Spanish","Tamil","Telugu","Kannada","Malayalam","Marathi","Bengali","Urdu"];
const accreditationPool = ["CBSE Affiliated","CISCE Affiliated","IB World School","Cambridge International (CAIE)","COBSE","IPSC Member","NAAC / School Excellence","ISO 9001 Certified"];
const tagPool = ["CBSE Board","ICSE Board","IB Curriculum","JEE & NEET Focus","Small Classes","Sports & Athletics","Value Education","NRI Friendly","Financial Aid","Arts & Culture","Science & Robotics","Residential Community"];

// Local campus photos in public/images (all verified offline, never depend on external URLs)
const validImages = Array.from({ length: 24 }, (_, i) => `/images/campus-${String(i + 1).padStart(2, "0")}.jpg`).filter((_, i) => i !== 14);

function pick<T>(arr: T[], i: number): T { return arr[i % arr.length]; }
function pickMany<T>(arr: T[], start: number, count: number): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i++) out.push(arr[(start + i * 3) % arr.length]);
  return Array.from(new Set(out));
}
function slugify(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
function clamp(n: number, min: number, max: number) { return Math.max(min, Math.min(max, n)); }

type SeedRow = Record<string, unknown>;
const schools: SeedRow[] = [];

for (let i = 0; i < 100; i++) {
  const st = states[i % states.length];
  const cityObj = st.cities[(Math.floor(i / states.length) + i) % st.cities.length];
  const city = cityObj.name;

  // 100 unique (prefix, suffix) combinations
  const prefix = prefixes[i % 50];
  const suffix = suffixes[Math.floor(i / 50)];
  const finalName = `${prefix} ${suffix}`;

  const slug = slugify(`${finalName}-${city}`);
  const school_type = pick(types, i);
  const boarding_type = pick(boardingTypes, i);
  const board = pick(boards, i);
  const founded = 1955 + ((i * 7) % 66);
  const enrollment = 140 + ((i * 37) % 1300);
  const tuition = 140000 + ((i * 29371) % 780000);
  const boardingFee = 100000 + ((i * 17313) % 520000);
  const totalCost = tuition + boardingFee;
  const rating = Math.round((3.6 + ((i % 15) * 0.1)) * 10) / 10;
  const reviewCount = 18 + ((i * 13) % 340);
  const acceptance = 22 + ((i * 7) % 62);
  const grad = 90 + ((i * 3) % 10); // board pass percentage
  const boardAvg = 76 + ((i * 5) % 22); // class 12 average marks %
  const aid = i % 4 !== 0;
  const aidPct = aid ? 12 + ((i * 9) % 45) : 0;
  const campus = 10 + ((i * 17) % 140);
  const intl = 2 + ((i * 3) % 28); // NRI + international students %
  const parentSat = 82 + ((i * 5) % 17);
  const safety = 86 + ((i * 3) % 14);
  const college = 91 + ((i * 2) % 9);
  const tuition_tier = totalCost < 500000 ? "Value" : totalCost < 1000000 ? "Mid-Range" : "Premium";
  const ap = 8 + ((i * 2) % 28); // repurpose column ap_courses -> advanced/honours subjects offered
  const studentTeacher = `${6 + (i % 11)}:1`; // 6:1 to 16:1
  const gradeRange = ["6-12", "1-12", "9-12", "4-12", "K-12"][i % 5];
  const minAge = gradeRange === "K-12" ? 3 : gradeRange === "1-12" ? 6 : gradeRange === "4-12" ? 8 : gradeRange === "6-12" ? 11 : 14;
  const maxAge = 18;
  const programs = pickMany(programPool, i, 5 + (i % 4));
  const sports = pickMany(sportPool, i + 2, 6 + (i % 6));
  const clubs = pickMany(clubPool, i + 1, 6 + (i % 5));
  const facilities = pickMany(facilityPool, i + 3, 7 + (i % 5));
  const languages = pickMany(languagePool, i, 2 + (i % 3));
  const accreditation = [board === "CBSE" ? "CBSE Affiliated" : board === "ICSE (CISCE)" ? "CISCE Affiliated" : board === "IB" ? "IB World School" : board === "Cambridge IGCSE" ? "Cambridge International (CAIE)" : "State Board Recognised", ...pickMany(accreditationPool, i, 2)];
  const boardTag = board === "ICSE (CISCE)" ? "ICSE Board" : board === "CBSE" ? "CBSE Board" : board;
  const tags = Array.from(new Set([
    boardTag,
    ...pickMany(tagPool.filter((t) => !t.endsWith("Board") && !t.includes("Curriculum")), i + 3, 3),
  ]));
  const rel = pick(religions, i);
  const lat = Number((cityObj.lat + ((i % 7) - 3) * 0.008).toFixed(5));
  const lon = Number((cityObj.lon + ((i % 5) - 2) * 0.008).toFixed(5));
  const phone = `+91 ${cityObj.std} ${4100000 + ((i * 7391) % 899999)}`;
  const pincode = 110001 + ((i * 1373) % 689000);
  const domain = slug.replace(/[^a-z0-9]/g, "").slice(0, 22) || "school";
  const imageUrl = validImages[i % validImages.length];
  const gallery = [imageUrl, validImages[(i + 3) % validImages.length], validImages[(i + 8) % validImages.length], validImages[(i + 13) % validImages.length]];
  const streets = ["Ashoka Marg", "Bapuji Nagar Road", "Shanti Niketan", "Saraswati Vihar", "Gandhi Gram Road", "Vidya Nagar", "Neem Marg", "Peepal Chowk", "Jawahar Nagar", "Shivaji Path"];
  const address = `${25 + ((i * 23) % 450)}, ${streets[i % streets.length]}, ${city}, ${st.state} - ${pincode}`;

  const short_description = `${finalName} is a ${school_type.toLowerCase()} residential school in ${city}, ${st.state}, offering ${board} curriculum from Class ${gradeRange.replace("-", " to ")} with ${boarding_type.toLowerCase()} and strong academic support.`;
  const description = `${finalName} is a well-established ${school_type.toLowerCase()} residential school situated in ${city}, ${st.state}. Established in ${founded}, the school educates around ${enrollment} students from Class ${gradeRange.replace("-", " to ")} on a green ${campus}-acre campus. Affiliated to ${board}, it is popular among families seeking disciplined hostel life, caring house-parents, and strong preparation for Indian board examinations and competitive entrance tests such as JEE, NEET, and CUET.\n\nAcademically, the school offers programmes including ${programs.slice(0, 4).join(", ")} with an average class size supported by a ${studentTeacher} student-teacher ratio. Students can also explore co-curricular interests in ${clubs.slice(0, 4).join(", ").toLowerCase()}, and compete in sports like ${sports.slice(0, 4).join(", ").toLowerCase()}. Students perform strongly in their Class 10 and Class 12 board examinations, with an average score of ${boardAvg}% and a ${grad}% board pass rate.\n\nResidential life at ${finalName} includes supervised study hours (prep), nutritious vegetarian and non-vegetarian meals, 24/7 medical support, house activities, and regular cultural festivals such as Independence Day, Republic Day, and Annual Day celebrations. The school welcomes students from across India as well as NRI families from abroad, and the admissions office assists with applications, campus visits, and scholarship or sibling discounts.`;

  const meta_title = `${finalName}, ${city} - Fees, Reviews & Admission (${st.state})`;
  const meta_description = `${finalName} in ${city}, ${st.state}: check ${board} boarding school fees (₹${(totalCost / 100000).toFixed(2)} lakh/year), ratings, hostel facilities, curriculum, and admissions guidance.`;

  schools.push({
    slug, name: finalName, short_description, description,
    city, state: st.state, region: st.region, country: "India", address,
    latitude: lat, longitude: lon,
    school_type, grade_range: gradeRange, min_age: minAge, max_age: maxAge,
    enrollment, student_teacher_ratio: studentTeacher, acceptance_rate: acceptance, graduation_rate: grad, board_average: boardAvg,
    tuition_yearly: tuition, boarding_fee_yearly: boardingFee, application_fee: 500 + ((i % 6) * 500),
    financial_aid_available: aid, financial_aid_percent: aidPct,
    accreditation, programs, sports, clubs, facilities, languages,
    ap_courses: ap, boarding_type, founded_year: founded, campus_size_acres: campus,
    religious_affiliation: rel, uniform_required: i % 6 !== 0, international_students_percent: intl,
    rating: clamp(rating, 3.6, 5.0), review_count: reviewCount, parent_satisfaction: parentSat,
    safety_score: safety, college_placement_rate: college,
    website: `https://${domain}.edu.example`, phone,
    email: `info@${domain}.edu.example`, admissions_email: `admissions@${domain}.edu.example`,
    image_url: imageUrl, gallery, featured: i < 12, tuition_tier, tags,
    board, meta_title, meta_description,
  });
}

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`DROP TABLE IF EXISTS schools`);
    await client.query(`
      CREATE TABLE schools (
        id SERIAL PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        short_description TEXT NOT NULL,
        description TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        region TEXT NOT NULL,
        country TEXT NOT NULL DEFAULT 'India',
        address TEXT NOT NULL,
        latitude DOUBLE PRECISION,
        longitude DOUBLE PRECISION,
        school_type TEXT NOT NULL,
        board TEXT NOT NULL,
        grade_range TEXT NOT NULL,
        min_age INTEGER NOT NULL,
        max_age INTEGER NOT NULL,
        enrollment INTEGER NOT NULL,
        student_teacher_ratio TEXT NOT NULL,
        acceptance_rate INTEGER NOT NULL,
        graduation_rate INTEGER NOT NULL,
        board_average INTEGER,
        tuition_yearly INTEGER NOT NULL,
        boarding_fee_yearly INTEGER NOT NULL,
        application_fee INTEGER NOT NULL,
        financial_aid_available BOOLEAN NOT NULL DEFAULT false,
        financial_aid_percent INTEGER NOT NULL DEFAULT 0,
        accreditation TEXT[] NOT NULL DEFAULT '{}',
        programs TEXT[] NOT NULL DEFAULT '{}',
        sports TEXT[] NOT NULL DEFAULT '{}',
        clubs TEXT[] NOT NULL DEFAULT '{}',
        facilities TEXT[] NOT NULL DEFAULT '{}',
        languages TEXT[] NOT NULL DEFAULT '{}',
        ap_courses INTEGER NOT NULL DEFAULT 0,
        boarding_type TEXT NOT NULL,
        founded_year INTEGER NOT NULL,
        campus_size_acres INTEGER NOT NULL,
        religious_affiliation TEXT NOT NULL,
        uniform_required BOOLEAN NOT NULL DEFAULT false,
        international_students_percent INTEGER NOT NULL DEFAULT 0,
        rating NUMERIC(2,1) NOT NULL,
        review_count INTEGER NOT NULL DEFAULT 0,
        parent_satisfaction INTEGER NOT NULL DEFAULT 0,
        safety_score INTEGER NOT NULL DEFAULT 0,
        college_placement_rate INTEGER NOT NULL DEFAULT 0,
        website TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        admissions_email TEXT NOT NULL,
        image_url TEXT NOT NULL,
        gallery TEXT[] NOT NULL DEFAULT '{}',
        featured BOOLEAN NOT NULL DEFAULT false,
        tuition_tier TEXT NOT NULL,
        tags TEXT[] NOT NULL DEFAULT '{}',
        meta_title TEXT NOT NULL,
        meta_description TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX idx_schools_state ON schools(state);
      CREATE INDEX idx_schools_region ON schools(region);
      CREATE INDEX idx_schools_type ON schools(school_type);
      CREATE INDEX idx_schools_board ON schools(board);
      CREATE INDEX idx_schools_rating ON schools(rating DESC);
      CREATE INDEX idx_schools_tuition ON schools(tuition_yearly);
      CREATE INDEX idx_schools_featured ON schools(featured);
      CREATE UNIQUE INDEX schools_slug_unique_idx ON schools(slug);
      CREATE INDEX schools_school_type_idx ON schools(school_type);
      CREATE INDEX schools_featured_rating_idx ON schools(featured DESC, rating DESC);
      CREATE TABLE IF NOT EXISTS counselling_leads (
        id SERIAL PRIMARY KEY,
        parent_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        city TEXT,
        student_class TEXT,
        budget TEXT,
        board TEXT,
        school_slug TEXT,
        school_name TEXT,
        message TEXT,
        source_page TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_counselling_leads_created_at ON counselling_leads(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_counselling_leads_school_slug ON counselling_leads(school_slug);
    `);

    const insert = `
      INSERT INTO schools (
        slug,name,short_description,description,city,state,region,country,address,latitude,longitude,
        school_type,board,grade_range,min_age,max_age,enrollment,student_teacher_ratio,acceptance_rate,graduation_rate,board_average,
        tuition_yearly,boarding_fee_yearly,application_fee,financial_aid_available,financial_aid_percent,
        accreditation,programs,sports,clubs,facilities,languages,ap_courses,boarding_type,founded_year,campus_size_acres,
        religious_affiliation,uniform_required,international_students_percent,rating,review_count,parent_satisfaction,safety_score,college_placement_rate,
        website,phone,email,admissions_email,image_url,gallery,featured,tuition_tier,tags,meta_title,meta_description
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
        $12,$13,$14,$15,$16,$17,$18,$19,$20,$21,
        $22,$23,$24,$25,$26,
        $27,$28,$29,$30,$31,$32,$33,$34,$35,$36,
        $37,$38,$39,$40,$41,$42,$43,$44,
        $45,$46,$47,$48,$49,$50,$51,$52,$53,$54,$55
      )
    `;

    for (const s of schools) {
      await client.query(insert, [
        s.slug,s.name,s.short_description,s.description,s.city,s.state,s.region,s.country,s.address,s.latitude,s.longitude,
        s.school_type,s.board,s.grade_range,s.min_age,s.max_age,s.enrollment,s.student_teacher_ratio,s.acceptance_rate,s.graduation_rate,s.board_average,
        s.tuition_yearly,s.boarding_fee_yearly,s.application_fee,s.financial_aid_available,s.financial_aid_percent,
        s.accreditation,s.programs,s.sports,s.clubs,s.facilities,s.languages,s.ap_courses,s.boarding_type,s.founded_year,s.campus_size_acres,
        s.religious_affiliation,s.uniform_required,s.international_students_percent,s.rating,s.review_count,s.parent_satisfaction,s.safety_score,s.college_placement_rate,
        s.website,s.phone,s.email,s.admissions_email,s.image_url,s.gallery,s.featured,s.tuition_tier,s.tags,s.meta_title,s.meta_description
      ]);
    }

    await client.query("COMMIT");
    console.log(`Seeded ${schools.length} Indian schools`);
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
