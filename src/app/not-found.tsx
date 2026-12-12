import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-page md:min-h-full">
      <p className="text-[18px] font-bold">الصفحة غير موجودة</p>
      <Link href="/" className="rounded-xl bg-brand px-6 py-3 font-bold text-white">
        العودة إلى القائمة
      </Link>
    </div>
  );
}
