import type roadmap from '../../data/roadmap.json';

export type Milestone = typeof roadmap.chapters[number]['milestones'][number];
export type Progress = Record<string, boolean>;

export function itemKey(chapterId: string, milestoneId: string, groupId: string, itemId: string) {
  return JSON.stringify([chapterId, milestoneId, groupId, itemId]);
}

export function getCounts(chapterId: string, milestone: Milestone, progress: Progress) {
  const items = milestone.checklist.flatMap(group => group.items.map(item => ({ item, key: itemKey(chapterId, milestone.id, group.id, item.id) })));
  return { total: items.length, done: items.filter(({ item, key }) => progress[key] ?? item.done).length };
}

type Props = { chapterId: string; milestone: Milestone; progress: Progress; onToggle: (key: string, checked: boolean) => void };

export default function MilestoneCard({ chapterId, milestone, progress, onToggle }: Props) {
  const counts = getCounts(chapterId, milestone, progress);
  const percent = counts.total ? Math.round(counts.done / counts.total * 100) : 0;
  const status = counts.total && counts.done === counts.total ? 'Completed' : counts.done ? 'In progress' : ({ 'completed': 'Completed', 'in-progress': 'In progress', 'planned': 'On the horizon', 'wish': 'A little wish' }[milestone.status] || milestone.status);
  return (
    <article className="milestone">
      <div className="milestone-top"><span className="milestone-tag">{milestone.tag}</span><span className={`milestone-status ${counts.total && counts.done === counts.total ? 'status-completed' : counts.done ? 'status-in-progress' : `status-${milestone.status}`}`}><span />{status}</span></div>
      <h4>{milestone.title}</h4>
      <p>{milestone.description}</p>
      {'note' in milestone && milestone.note && <p className="milestone-note">{milestone.note} {'sourceUrl' in milestone && milestone.sourceUrl && <a href={milestone.sourceUrl} target="_blank" rel="noopener noreferrer">Microsoft Learn ↗</a>}</p>}
      <div className="milestone-progress"><span>YOUR PROGRESS</span><span>{counts.done} / {counts.total}</span></div>
      <div className="milestone-progress-track" role="progressbar" aria-label={`${milestone.title} checklist progress`} aria-valuemin={0} aria-valuemax={counts.total} aria-valuenow={counts.done}><div style={{ width: `${percent}%` }} /></div>
      <details className="milestone-details">
        <summary>Explore the path <span aria-hidden="true">↗</span></summary>
        <div className="milestone-groups">{milestone.checklist.map(group => {
          const groupDone = group.items.filter(item => progress[itemKey(chapterId, milestone.id, group.id, item.id)] ?? item.done).length;
          return <details className="milestone-group" key={group.id}><summary><span>{group.title}</span><span>{groupDone}/{group.items.length} <span aria-hidden="true">⌄</span></span></summary><ul>{group.items.map(item => {
            const key = itemKey(chapterId, milestone.id, group.id, item.id);
            const checked = progress[key] ?? item.done;
            return <li key={item.id}><label className="milestone-check"><input type="checkbox" checked={checked} onChange={event => onToggle(key, event.target.checked)} /><span>{item.label}</span></label></li>;
          })}</ul></details>;
        })}</div>
      </details>
    </article>
  );
}
