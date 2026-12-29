import { query, queryOne } from "./db";
import { School, SchoolListItem } from "./types";

export type ListParams = {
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
  page?: number;
  pageSize?: number;
};

export async function getSchools(params: ListParams) {
  const pageSize = params.pageSize ?? 12;
  const page = Math.max(1, params.page ?? 1);
  const offset = (page - 1) * pageSize;
  const where: string[] = [];
  const values: unknown[] = [];
  let i = 1;

  if (params.q && params.q.trim()) {
    const q = `%${params.q.trim()}%`;
    where.push(`(name ILIKE $${i} OR city ILIKE $${i} OR state ILIKE $${i} OR short_description ILIKE $${i} OR description ILIKE $${i} OR EXISTS (SELECT 1 FROM unnest(tags) t WHERE t ILIKE $${i}) OR EXISTS (SELECT 1 FROM unnest(programs) p WHERE p ILIKE $${i}))`);
    values.push(q);
    i++;
  }
  if (params.state && params.state !== "all") {
    where.push(`state = $${i++}`);
    values.push(params.state);
  }
  if (params.region && params.region !== "all") {
    where.push(`region = $${i++}`);
    values.push(params.region);
  }
  if (params.type && params.type !== "all") {
    where.push(`school_type = $${i++}`);
    values.push(params.type);
  }
  if (params.board && params.board !== "all") {
    where.push(`board = $${i++}`);
    values.push(params.board);
  }
  if (params.boarding && params.boarding !== "all") {
    where.push(`boarding_type = $${i++}`);
    values.push(params.boarding);
  }
  if (params.tuition && params.tuition !== "all") {
    where.push(`tuition_tier = $${i++}`);
    values.push(params.tuition);
  }
  if (params.minRating) {
    const mr = Number(params.minRating);
    if (!Number.isNaN(mr)) { where.push(`rating >= $${i++}`); values.push(mr); }
  }
  if (params.minTuition) {
    const v = Number(params.minTuition);
    if (!Number.isNaN(v)) { where.push(`tuition_yearly >= $${i++}`); values.push(v); }
  }
  if (params.maxTuition) {
    const v = Number(params.maxTuition);
    if (!Number.isNaN(v)) { where.push(`tuition_yearly <= $${i++}`); values.push(v); }
  }
  if (params.financialAid === "true") {
    where.push(`financial_aid_available = true`);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  let orderBy = "featured DESC, rating DESC, review_count DESC";
  switch (params.sort) {
    case "rating": orderBy = "rating DESC, review_count DESC"; break;
    case "tuition_low": orderBy = "tuition_yearly ASC, rating DESC"; break;
    case "tuition_high": orderBy = "tuition_yearly DESC, rating DESC"; break;
    case "enrollment_low": orderBy = "enrollment ASC, rating DESC"; break;
    case "enrollment_high": orderBy = "enrollment DESC, rating DESC"; break;
    case "name": orderBy = "name ASC"; break;
    case "newest": orderBy = "founded_year DESC"; break;
    case "featured":
    default: orderBy = "featured DESC, rating DESC, review_count DESC"; break;
  }

  const countRows = await query<{ count: string }>(
    `SELECT COUNT(*)::text as count FROM schools ${whereSql}`,
    values
  );
  const total = Number(countRows[0]?.count || 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const rows = await query<SchoolListItem>(
    `SELECT id, slug, name, short_description, city, state, region, country, school_type, board, grade_range,
            enrollment, student_teacher_ratio, tuition_yearly, boarding_fee_yearly, financial_aid_available,
            rating, review_count, image_url, featured, tuition_tier, tags, boarding_type,
            acceptance_rate, graduation_rate, campus_size_acres, founded_year
     FROM schools ${whereSql}
     ORDER BY ${orderBy}
     LIMIT $${i++} OFFSET $${i++}`,
    [...values, pageSize, offset]
  );

  return { schools: rows, total, page, totalPages, pageSize };
}

export async function getSchoolBySlug(slug: string) {
  return queryOne<School>(`SELECT * FROM schools WHERE slug = $1`, [slug]);
}

export async function getFeaturedSchools(limit = 6) {
  return query<SchoolListItem>(
    `SELECT id, slug, name, short_description, city, state, region, country, school_type, board, grade_range,
            enrollment, student_teacher_ratio, tuition_yearly, boarding_fee_yearly, financial_aid_available,
            rating, review_count, image_url, featured, tuition_tier, tags, boarding_type,
            acceptance_rate, graduation_rate, campus_size_acres, founded_year
     FROM schools ORDER BY featured DESC, rating DESC LIMIT $1`,
    [limit]
  );
}

export async function getRelatedSchools(school: School, limit = 4) {
  return query<SchoolListItem>(
    `SELECT id, slug, name, short_description, city, state, region, country, school_type, board, grade_range,
            enrollment, student_teacher_ratio, tuition_yearly, boarding_fee_yearly, financial_aid_available,
            rating, review_count, image_url, featured, tuition_tier, tags, boarding_type,
            acceptance_rate, graduation_rate, campus_size_acres, founded_year
     FROM schools
     WHERE slug != $1 AND (state = $2 OR region = $3 OR school_type = $4)
     ORDER BY (CASE WHEN state = $2 THEN 2 ELSE 0 END) + (CASE WHEN school_type = $4 THEN 1 ELSE 0 END) DESC, rating DESC
     LIMIT $5`,
    [school.slug, school.state, school.region, school.school_type, limit]
  );
}

export async function getFilterOptions() {
  const [states, regions, types, boards, boardingTypes, stats] = await Promise.all([
    query<{ state: string; count: string }>(`SELECT state, COUNT(*)::text as count FROM schools GROUP BY state ORDER BY state`),
    query<{ region: string; count: string }>(`SELECT region, COUNT(*)::text as count FROM schools GROUP BY region ORDER BY region`),
    query<{ school_type: string; count: string }>(`SELECT school_type, COUNT(*)::text as count FROM schools GROUP BY school_type ORDER BY school_type`),
    query<{ board: string; count: string }>(`SELECT board, COUNT(*)::text as count FROM schools GROUP BY board ORDER BY count DESC`),
    query<{ boarding_type: string; count: string }>(`SELECT boarding_type, COUNT(*)::text as count FROM schools GROUP BY boarding_type ORDER BY boarding_type`),
    query<{ total: string; min_tuition: number; max_tuition: number; avg_rating: string; states: string; aid_count: string }>(
      `SELECT COUNT(*)::text as total, MIN(tuition_yearly) as min_tuition, MAX(tuition_yearly) as max_tuition,
              ROUND(AVG(rating)::numeric,1)::text as avg_rating, COUNT(DISTINCT state)::text as states,
              SUM(CASE WHEN financial_aid_available THEN 1 ELSE 0 END)::text as aid_count
       FROM schools`
    ),
  ]);
  return {
    states,
    regions,
    types,
    boards,
    boardingTypes,
    stats: stats[0] || { total: "0", min_tuition: 0, max_tuition: 0, avg_rating: "0", states: "0", aid_count: "0" },
  };
}

export async function getAllSchoolSlugs() {
  return query<{ slug: string; name: string; state: string; updated_at: string }>(
    `SELECT slug, name, state, created_at::text as updated_at FROM schools ORDER BY name`
  );
}

export async function getStateSummaries() {
  return query<{ state: string; region: string; count: string; avg_rating: string }>(
    `SELECT state, region, COUNT(*)::text as count, ROUND(AVG(rating)::numeric,1)::text as avg_rating
     FROM schools GROUP BY state, region ORDER BY count DESC, state`
  );
}

export async function getSchoolsBySlugs(slugs: string[]) {
  if (!slugs.length) return [];
  return query<School>(
    `SELECT * FROM schools WHERE slug = ANY($1::text[])`,
    [slugs]
  );
}

export async function getStateAverages(state: string) {
  return queryOne<{
    count: string;
    avg_tuition: string;
    avg_total_cost: string;
    avg_rating: string;
    avg_enrollment: string;
    avg_ratio_num: string;
  }>(
    `SELECT COUNT(*)::text as count,
            ROUND(AVG(tuition_yearly))::text as avg_tuition,
            ROUND(AVG(tuition_yearly + boarding_fee_yearly))::text as avg_total_cost,
            ROUND(AVG(rating)::numeric, 2)::text as avg_rating,
            ROUND(AVG(enrollment))::text as avg_enrollment,
            ROUND(AVG(CAST(SPLIT_PART(student_teacher_ratio, ':', 1) AS NUMERIC)), 1)::text as avg_ratio_num
     FROM schools WHERE state = $1`,
    [state]
  );
}

export async function getTopRatedSchools(limit = 10) {
  return query<SchoolListItem>(
    `SELECT id, slug, name, short_description, city, state, region, country, school_type, board, grade_range,
            enrollment, student_teacher_ratio, tuition_yearly, boarding_fee_yearly, financial_aid_available,
            rating, review_count, image_url, featured, tuition_tier, tags, boarding_type,
            acceptance_rate, graduation_rate, campus_size_acres, founded_year
     FROM schools ORDER BY rating DESC, review_count DESC LIMIT $1`,
    [limit]
  );
}
