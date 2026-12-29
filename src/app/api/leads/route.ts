import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

type LeadPayload = {
  parentName?: string;
  phone?: string;
  email?: string;
  city?: string;
  studentClass?: string;
  budget?: string;
  board?: string;
  schoolSlug?: string;
  schoolName?: string;
  message?: string;
  sourcePage?: string;
};

function clean(v: unknown, max = 200) {
  return String(v ?? "").trim().slice(0, max);
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

async function ensureLeadsTable() {
  await pool.query(`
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
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parentName = clean(body.parentName, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160).toLowerCase();
  const city = clean(body.city, 120);
  const studentClass = clean(body.studentClass, 60);
  const budget = clean(body.budget, 60);
  const board = clean(body.board, 60);
  const schoolSlug = clean(body.schoolSlug, 160);
  const schoolName = clean(body.schoolName, 200);
  const message = clean(body.message, 1200);
  const sourcePage = clean(body.sourcePage, 300);

  if (parentName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
  }
  if (!isPhone(phone)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    await ensureLeadsTable();
    await pool.query(
      `INSERT INTO counselling_leads
        (parent_name, phone, email, city, student_class, budget, board, school_slug, school_name, message, source_page)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [parentName, phone, email || null, city || null, studentClass || null, budget || null, board || null, schoolSlug || null, schoolName || null, message || null, sourcePage || null]
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead save failed", error);
    return NextResponse.json({ ok: false, error: "Unable to submit right now. Please try again." }, { status: 500 });
  }
}
