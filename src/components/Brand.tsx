import Image from "next/image";
import Link from "next/link";
import mark from "../../public/meeting-pleats.svg";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="AIBao home">
      <Image src={mark} alt="" width={40} height={40} />
      <span>AIBao</span>
    </Link>
  );
}
