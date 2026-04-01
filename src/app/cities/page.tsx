import Link from "next/link";

export default function Cities() {
  return (
    <div>
      <div>Cities</div>
      <div>
        <Link href="/cities/marseille">Marseille</Link>
        <Link href="/cities/paris">Paris</Link>
      </div>
    </div>
  );
}
