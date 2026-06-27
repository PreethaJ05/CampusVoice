const DashboardCard = ({ title, value, icon }) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center gap-3 text-slate-600">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{title}</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  </div>
);

export default DashboardCard;
