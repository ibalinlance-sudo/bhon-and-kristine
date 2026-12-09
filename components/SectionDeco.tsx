// Soft background for a light section, in the champagne & terracotta palette: a champagne wash, a fine bronze
// frame, and the watercolour rose sprays in some corners. Each corner has its own spray (public/decoration);
// the side sprays (ml / mr) reuse the bottom-left bouquet. Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr";

const SRC: Record<Spot, string> = {
  tl: "/decoration/top-left.webp",
  tr: "/decoration/top-right.webp",
  bl: "/decoration/bottom-left.webp",
  br: "/decoration/bottom-right.webp",
  ml: "/decoration/flower-deco.webp",
  mr: "/decoration/flower-deco.webp",
};

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC[s]} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
