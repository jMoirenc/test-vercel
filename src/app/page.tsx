import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div>Meteo App</div>
      <div>
        <Image src="/file.svg" width={50} height={50} alt="example image" />
      </div>
    </div>
  );
}
