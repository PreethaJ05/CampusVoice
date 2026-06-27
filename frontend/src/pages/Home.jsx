import { Link } from 'react-router-dom';

const Home = () => (
  <section className="container mx-auto space-y-8 px-4 py-10 lg:px-0">
    <div className="rounded-[2rem] bg-gradient-to-r from-sky-600 via-cyan-600 to-slate-900 p-10 text-white shadow-xl">
      <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">CampusVoice — College Complaint Management</h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-100">Submit campus issues, track progress, and help make your college safer and more comfortable. Students and admins can manage complaints from one unified system.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/register" className="rounded-full bg-white px-6 py-3 text-slate-900 shadow hover:bg-slate-100">Create Account</Link>
        <Link to="/login" className="rounded-full border border-white px-6 py-3 text-white hover:bg-white/10">Login</Link>
      </div>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      {[
        { title: 'Report Issues', description: 'File complaints with images, categories, and priorities.', badge: 'Student' },
        { title: 'Admin Workflow', description: 'Assign departments, update statuses, and monitor analytics.', badge: 'Admin' },
        { title: 'Live Tracking', description: 'See complaint status, notifications, and resolution timelines.', badge: 'Real-time' }
      ].map((card) => (
        <article key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">{card.badge}</span>
          <h2 className="mt-5 text-xl font-semibold text-slate-900">{card.title}</h2>
          <p className="mt-3 text-slate-600">{card.description}</p>
        </article>
      ))}
    </div>

    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Complaint Feed</h2>
      <p className="mt-3 text-slate-600">Public complaint feed is available once you login. Explore campus issues, vote on priorities, and stay informed.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/login" className="rounded-full bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Login to view feed</Link>
        <Link to="/register" className="rounded-full border border-slate-300 px-5 py-3 text-slate-700 hover:bg-slate-50">Register as student</Link>
      </div>
    </div>
  </section>
);

export default Home;
