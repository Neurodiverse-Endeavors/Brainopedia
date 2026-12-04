interface ComorbidityItem {
  name: string;
  rangeLabel: string;
  min: number;
  max: number;
  sources: string;
}

const comorbidityData: ComorbidityItem[] = [
  {
    name: 'Anxiety Disorders',
    rangeLabel: '20–42%',
    min: 20,
    max: 42,
    sources: 'Lai et al., 2019; Hollocks et al., 2019; Micai et al., 2023',
  },
  {
    name: 'Depression',
    rangeLabel: '11–37%',
    min: 11,
    max: 37,
    sources: 'Lai et al., 2019; Hudson et al., 2019; Micai et al., 2023',
  },
  {
    name: 'ADHD',
    rangeLabel: '28–40%',
    min: 28,
    max: 40,
    sources: 'Lai et al., 2019; Rong et al., 2021; Micai et al., 2023',
  },
  {
    name: 'Obsessive-Compulsive Disorder',
    rangeLabel: '9–24%',
    min: 9,
    max: 24,
    sources: 'Lai et al., 2019; Martin et al., 2020; Mutluer et al., 2022',
  },
  {
    name: 'Sleep Disorders',
    rangeLabel: '40–80%',
    min: 40,
    max: 80,
    sources: 'Carmassi et al., 2019; Lugo et al., 2020; Schwichtenberg et al., 2022',
  },
];

export function ASDComorbidities() {
  return (
    <div className="w-full max-w-xl mx-auto min-w-0 font-spartan text-[#0c264d]">
      {/* Header */}
      <div className="text-center pb-3 mb-4 border-b border-[#0c264d]/20">
        <h3 className="text-lg sm:text-xl font-bold text-[#0c264d]">
          Autism Spectrum Disorder
        </h3>
        <p className="text-xs sm:text-sm font-normal text-slate-600 mt-0.5">
          Co-occurring Mental Health Conditions
        </p>
      </div>

      {/* Main Soft Chart Panel */}
      <div className="bg-[#f4f4f4]/60 border border-[#2abcd4]/35 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <p className="text-xs uppercase tracking-wider font-medium text-[#0c264d]/80">
            Common Co-occurring Conditions
          </p>

          {/* Soft Legend */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-normal text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-2 rounded-sm bg-[#0c264d]/15"></span>
              Lower Estimate
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-2 rounded-sm bg-[#2abcd4]/70"></span>
              Reported Range
            </span>
          </div>
        </div>

        {/* Scale Markers */}
        <div className="hidden sm:flex justify-between text-[10px] font-normal text-slate-400 px-1 mb-2">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>

        {/* Comorbidity Rows */}
        <div className="space-y-3">
          {comorbidityData.map((item) => (
            <div
              key={item.name}
              className="bg-white border border-slate-200/80 rounded-lg p-3.5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-medium text-sm text-[#0c264d]">
                  {item.name}
                </span>
                <span className="bg-[#2abcd4]/15 text-[#0c264d] font-medium text-xs px-2.5 py-0.5 rounded-full shrink-0">
                  {item.rangeLabel}
                </span>
              </div>

              {/* Soft Proportional 0-100% Range Bar */}
              <div
                className="w-full h-2.5 bg-[#f4f4f4] rounded-full relative overflow-hidden mb-2"
                role="img"
                aria-label={`${item.name}: ${item.rangeLabel} prevalence`}
              >
                <div
                  className="absolute left-0 top-0 bottom-0 bg-[#0c264d]/15"
                  style={{ width: `${item.min}%` }}
                ></div>
                <div
                  className="absolute top-0 bottom-0 bg-[#2abcd4]/70 rounded-r-full"
                  style={{
                    left: `${item.min}%`,
                    width: `${item.max - item.min}%`,
                  }}
                ></div>
              </div>

              <p className="text-[11px] font-normal text-slate-500 leading-relaxed">
                {item.sources}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Soft Bottom Takeaway Box */}
      <div className="mt-4 bg-[#2abcd4]/10 border border-[#2abcd4]/40 rounded-xl p-4 text-center">
        <p className="text-xs sm:text-sm font-medium text-[#0c264d] leading-relaxed">
          Autistic individuals experience mental health conditions at significantly higher rates than the general population.
        </p>
        <p className="text-[11px] font-normal italic text-slate-600 mt-1">
          Comprehensive mental health assessment is essential for wellbeing.
        </p>
      </div>

      {/* Footer & Branding */}
      <div className="mt-3 text-center space-y-0.5">
        <p className="text-[11px] font-normal italic text-slate-500">
          Sources cited are representative meta-analyses and reviews; rates vary across clinical vs. lifetime criteria.
        </p>
        <p className="text-[11px] font-bold text-[#0c264d] tracking-wide">
          brainopedia.org
        </p>
      </div>
    </div>
  );
}