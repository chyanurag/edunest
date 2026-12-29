export type School = {
  id: number;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  city: string;
  state: string;
  region: string;
  country: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  school_type: "Co-ed" | "Boys" | "Girls";
  board: string;
  grade_range: string;
  min_age: number;
  max_age: number;
  enrollment: number;
  student_teacher_ratio: string;
  acceptance_rate: number;
  graduation_rate: number;
  board_average: number | null;
  tuition_yearly: number;
  boarding_fee_yearly: number;
  application_fee: number;
  financial_aid_available: boolean;
  financial_aid_percent: number;
  accreditation: string[];
  programs: string[];
  sports: string[];
  clubs: string[];
  facilities: string[];
  languages: string[];
  ap_courses: number;
  boarding_type: "Full Boarding" | "Weekly Boarding" | "Flexible Boarding";
  founded_year: number;
  campus_size_acres: number;
  religious_affiliation: string;
  uniform_required: boolean;
  international_students_percent: number;
  rating: number;
  review_count: number;
  parent_satisfaction: number;
  safety_score: number;
  college_placement_rate: number;
  website: string;
  phone: string;
  email: string;
  admissions_email: string;
  image_url: string;
  gallery: string[];
  featured: boolean;
  tuition_tier: "Value" | "Mid-Range" | "Premium";
  tags: string[];
  meta_title: string;
  meta_description: string;
  created_at: string;
};

export type SchoolListItem = Pick<
  School,
  | "id"
  | "slug"
  | "name"
  | "short_description"
  | "city"
  | "state"
  | "region"
  | "country"
  | "school_type"
  | "board"
  | "grade_range"
  | "enrollment"
  | "student_teacher_ratio"
  | "tuition_yearly"
  | "boarding_fee_yearly"
  | "financial_aid_available"
  | "rating"
  | "review_count"
  | "image_url"
  | "featured"
  | "tuition_tier"
  | "tags"
  | "boarding_type"
  | "acceptance_rate"
  | "graduation_rate"
  | "campus_size_acres"
  | "founded_year"
>;

export type SchoolFilters = {
  q?: string;
  state?: string;
  region?: string;
  type?: string;
  board?: string;
  boarding?: string;
  tuition?: string;
  minRating?: string;
  minTuition?: string;
  maxTuition?: string;
  financialAid?: string;
  sort?: string;
  page?: string;
};
