const posts = [
  { title: "테스트1", date: "2025.12.10" },
  { title: "테스트2", date: "2025.12.06" },
  { title: "테스트3", date: "2023.12.8" },
];

export default function BlogSection() {
  return (
    <div>
      <div className="pf-kicker">블로그</div>
      <h2 className="pf-title">자세한 문제해결 과정은 블로그에서 확인하세요</h2>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <div key={p.title} className="pf-card overflow-hidden">
            <div className="relative h-44 sm:h-56 bg-white/10">
              {/* 이미지 자리(캡쳐처럼 흐릿한 썸네일 느낌) */}
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute inset-0 backdrop-blur-[2px]" />
            </div>
            <div className="p-8">
              <div className="text-xl sm:text-2xl font-extrabold leading-snug">{p.title}</div>
              <div className="mt-3 text-white/45">{p.date}</div>
              <div className="mt-6 sm:mt-8 text-white/55">자세히 보기 》</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a className="pf-glass rounded-xl px-8 py-4 text-white/80 hover:text-white transition" href="https://github.com/HoGenny/HoGenny">
          블로그로 이동 ↗
        </a>
      </div>
    </div>
  );
}
