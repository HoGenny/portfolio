export default function ContactSection() {
  return (
    <div className="text-center">
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.14]">
        감사합니다
        <br />
        더 궁금한 점이 있다면
        <br />
        편하게 연락주세요
      </h2>

      <div className="mt-14 flex justify-center">
        <div className="pf-card w-[min(760px,94vw)] px-8 sm:px-12 py-9 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-6 sm:gap-y-8 gap-x-6 text-lg sm:text-xl leading-relaxed break-words">
            <div className="text-white/85 font-extrabold">전화번호</div>
            <div className="text-white/90 font-semibold">010-4730-9024</div>

            <div className="text-white/85 font-extrabold">이메일</div>
            <a
              className="text-white/90 font-semibold underline decoration-white/25 hover:decoration-white/60"
              href="mailto:tyui3024@gachon.ac.kr"
            >
              tyui3024@gachon.ac.kr
            </a>

            <div className="text-white/85 font-extrabold">Github</div>
            <a
              className="text-white/90 font-semibold underline decoration-white/25 hover:decoration-white/60"
              href="https://github.com/hoGenny"
              target="_blank"
              rel="noreferrer"
            >
              @hoGenny
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
