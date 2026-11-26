/* eslint-disable @next/next/no-img-element */

/** The "মহাকাশ" tile is three stacked layers inside a rounded square. */
function SpaceArt() {
  return (
    <span className="relative block size-[213.725px] overflow-hidden rounded-[17.156px]">
      <img src="/images/categories/space-bg.png" alt="" className="absolute inset-0 size-full max-w-none" />
      <img
        src="/images/categories/space-6.png"
        alt=""
        className="absolute top-[-5px] left-[-13px] size-[239.465px] max-w-none object-cover"
      />
      <img
        src="/images/categories/space-8.png"
        alt=""
        className="absolute top-[-34px] left-[-26px] h-[282px] w-[266px] max-w-none object-cover"
      />
    </span>
  );
}

/** Category illustration (~214px) exactly as on the landing page (Figma "Group 5" tiles). */
export function CategoryArt({ image }: { image: string }) {
  if (image === "space") return <SpaceArt />;
  if (image.endsWith("robotics.png"))
    return <img src={image} alt="" className="h-[213.8px] w-[208.17px] rounded-full object-cover" />;
  return <img src={image} alt="" width={213.73} height={213.71} />;
}
