export default function HeroSection() {
  return (
    <section className="pt-24 pb-28 text-center">
      <div className="mx-auto mb-9 flex w-fit items-center gap-4">
        <div className="h-16 w-16 rounded-3xl bg-blue-500/90" />
        <div className="h-16 w-16 rounded-3xl bg-emerald-400/90" />
        <div className="h-16 w-16 rounded-3xl bg-yellow-300/95" />
      </div>

      <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-[1.12]">
        안녕하세요,
        <br />
        인공지능 개발자
        <br />
        <span className="text-[color:var(--accent)]">신호진</span>입니다.
      </h1>

      <p className="mt-8 text-lg leading-8 text-white/60">
        모델을 만들고, 결과를 웹 데모로 보여주는 것을 좋아합니다.
        <br />
        함께 제품을 만들고 성장시킬 곳을 찾고 있습니다.
      </p>

      <div className="mt-10 flex justify-center">
        <a
          href="/resume.pdf"
          className="pf-glass rounded-xl px-8 py-4 text-white/85 hover:text-white transition"
        >
          이력서 다운로드 ↓
        </a>
      </div>
    </section>
  );
}
