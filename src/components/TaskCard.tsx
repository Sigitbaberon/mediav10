import { TrophyIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
export default function TaskCard({ task, onSubmit }) {
  const progress = Math.round((task.current_like / task.like_target) * 100);
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex flex-col gap-2 hover:scale-[1.01] transition">
      <div className="flex items-center gap-2 mb-2">
        <TrophyIcon className="w-6 h-6 text-yellow-500" />
        <span className="font-semibold text-lg">{task.title || task.link}</span>
        {task.status === 'closed' && <span className="ml-2 px-2 py-1 bg-red-100 text-red-600 rounded text-xs">Closed</span>}
      </div>
      <a href={task.link} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 flex items-center gap-1">
        {task.link}
        <ArrowUpRightIcon className="w-4 h-4" />
      </a>
      <div className="flex items-center gap-3">
        <span className="font-bold">{task.current_like}/{task.like_target}</span>
        <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded">
          <div className="bg-blue-600 h-2 rounded" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        {task.status === 'open' && (
          <button className="btn" onClick={() => onSubmit(task.id)}>
            Selesaikan & Dapat Koin
          </button>
        )}
      </div>
    </div>
  );
}