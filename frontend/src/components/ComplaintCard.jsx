import { Link } from 'react-router-dom';

const ComplaintCard = ({ complaint, onUpvote, disabled }) => {
  const buttonClasses = complaint.isUpvoted
    ? 'rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-sky-700'
    : 'rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to={`/complaints/${complaint._id}`} className="text-lg font-semibold text-slate-900 hover:text-sky-600">
            {complaint.title}
          </Link>
          <p className="mt-2 text-sm text-slate-600">{complaint.category} • {complaint.priority} priority</p>
        </div>
        <div className="inline-flex items-center gap-3 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
          <span>{complaint.status}</span>
          <span className="h-2 w-2 rounded-full bg-sky-600" />
          <span>{complaint.upvoteCount ?? complaint.upvotes?.length ?? 0} upvotes</span>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600 max-w-full overflow-hidden text-ellipsis">{complaint.description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
        <span>{complaint.isAnonymous ? 'Anonymous Student' : complaint.createdBy?.name || 'Student'}</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onUpvote}
          disabled={disabled}
          className={`${buttonClasses} ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
        >
          {complaint.isUpvoted ? '✅ Upvoted' : '👍 Upvote'}
        </button>
        <span className="text-sm text-slate-500">{complaint.upvoteCount ?? complaint.upvotes?.length ?? 0} supporters</span>
      </div>
    </div>
  );
};

export default ComplaintCard;
