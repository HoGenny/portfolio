export default function EducationSection() {
  return (
    <div>
      <div className="pf-kicker">교육 및 어학</div>

      <div className="mt-14 pf-card px-10 py-10">
        <div className="space-y-14">
          {/* item 1 */}
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <div className="flex items-start gap-4 text-white/55 font-semibold">
              <span className="mt-1 text-white/35">＊</span>
              <span className="text-2xl">2024 – 2027</span>
            </div>

            <div>
              <div className="text-3xl font-black tracking-tight">가천대학교</div>
              <div className="mt-2 text-white/55 text-xl">
                컴퓨터공학과 전공
              </div>

              <ul className="mt-6 space-y-3 text-white/70 leading-8">
                <li>• C, Java, 자료구조, 알고리즘, 데이터베이스 등 컴퓨터 공학(CS) 기초</li>
                <li>• React를 활용한 웹 프론트엔드 심화 과정</li>
                <li>• Python & PyTorch 기반 자연어 처리(NLP) 실습</li>
                <li>• AWS 클라우드 네이티브 환경 구축 및 배포</li>
              </ul>
            </div>
          </div>

          {/* <div className="pf-divider" /> */}

          {/* item 2 
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <div className="flex items-start gap-4 text-white/55 font-semibold">
              <span className="mt-1 text-white/35">＊</span>
              <span className="text-2xl">2013 – 2016</span>
            </div>

            <div>
              <div className="text-3xl font-black tracking-tight">디지털</div>
              <div className="mt-2 text-white/55 text-xl">디지털콘텐츠과</div>

              <ul className="mt-6 space-y-3 text-white/70 leading-8">
                <li>• 컴퓨터 그래픽, 3D 모델링, 영상 편집, 컴퓨터 음악 등 디지털 콘텐츠 제작 기술 교육</li>
              </ul>
            </div>
          </div> */}

          {/* 원하면 아래처럼 어학/자격도 같은 스타일로 추가 가능 */}
          {/* <div className="pf-divider" /> */}
        </div>
      </div>
    </div>
  );
}
