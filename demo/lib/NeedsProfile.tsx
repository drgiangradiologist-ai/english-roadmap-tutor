"use client";
import Link from "next/link";

export function NeedsProfile() {
  return (
    <div className="card mx-auto max-w-md space-y-3 text-center">
      <p>Bạn chưa làm bài xếp lớp.</p>
      <Link href="/onboarding" className="btn-primary">Làm bài xếp lớp</Link>
    </div>
  );
}
