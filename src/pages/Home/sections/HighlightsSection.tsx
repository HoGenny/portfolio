const items = [
  { title: "NLP / LLM", desc: "QA, retrieval, 평가 지표(F1/EM) 기반 개선" },
  { title: "Data", desc: "전처리/실험 재현/분석을 위한 파이프라인 구성" },
  { title: "Product-minded", desc: "데모/문서화를 통해 결과를 전달 가능한 형태로" },
];

export default function HighlightsSection() {
  return (
    <section>
      <h2 className="text-lg font-semibold">Highlights</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl border border-slate-200 p-5">
            <div className="font-medium">{it.title}</div>
            <p className="mt-2 text-sm text-slate-600 leading-6">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
