const cards = [
  {
    title: "모델/데이터 기반 개발",
    desc: "데이터 전처리, 평가 지표 설계, 실험 반복으로 성능을 개선합니다.",
    img: "/thumbnails/data.png",
    imgAlt: "데이터 분석 일러스트",
  },
  {
    title: "웹 데모/제품화",
    desc: "사용자가 이해하기 쉬운 UI로 결과를 시연하고 문서화합니다.",
    img: "/thumbnails/web.png",
    imgAlt: "웹 데모 일러스트",
  },
  {
    title: "커뮤니케이션 및 협업",
    desc: "요구사항을 정리하고 이슈 단위로 협업하며, 결과를 공유합니다.",
    img: "/thumbnails/team.png",
    imgAlt: "협업 일러스트",
  },
];

export default function CoreStrengthsSection() {
  return (
    <div>
      <div className="pf-kicker">핵심 역량</div>
      <h2 className="pf-title">유연하게 소통하고 견고하게 개발합니다.</h2>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="flex flex-col">
            <div className="pf-card overflow-hidden flex-1">
              {/* 이미지 영역 */}
              <div className="h-44 sm:h-52 bg-white/10">
                {c.img && (
                  <img
                    src={c.img}
                    alt={c.imgAlt ?? c.title}
                    className="h-full w-full object-cover"
                    draggable={false}
                    loading="lazy"
                  />
                )}
              </div>
              <div className="p-6 sm:p-7">
                <div className="text-xl sm:text-2xl font-extrabold leading-snug">{c.title}</div>
                <p className="mt-3 text-white/65 leading-7 text-base sm:text-[17px]">{c.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
