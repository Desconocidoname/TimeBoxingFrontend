import { useTaskStore } from '../../../store/useTaskStore';
import './TopPriorities.css';

export const TopPriorities = () => {
  const priorities = useTaskStore((state) => state.priorities);
  const updatePriority = useTaskStore((state) => state.updatePriority);

  return (
    <div className="priorities-card">
      <h3>Top Priorities</h3>
      <div className="priorities-list">
        {priorities.map((text, index) => (
          <div key={index} className="priority-item">
            <span className="priority-number">{index + 1}</span>
            <input
              type="text"
              className="priority-input"
              placeholder="Enfócate en tu objetivo..."
              value={text}
              onChange={(e) => updatePriority(index, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};