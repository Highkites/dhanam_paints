import Image from "next/image";

export default function Gallery() {
  return (
    <div>
      <h1>Gallery</h1>
      <Image src="/images/gallery1.jpg" width={400} height={300} alt="Work 1" />
      <Image src="/images/gallery2.jpg" width={400} height={300} alt="Work 2" />
    </div>
  );
}