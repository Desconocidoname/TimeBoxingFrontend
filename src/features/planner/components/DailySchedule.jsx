import './DailySchedule.css';

const generateTimeSlots = () => {
  const slots = [];
  for (let i = 5; i <= 23; i++) { 
    const ampm = i >= 12 ? 'PM' : 'AM';
    const hour12 = i % 12 || 12; 
    
    slots.push(`${hour12}:00 ${ampm}`);
    slots.push(`${hour12}:30 ${ampm}`);
  }
  return slots;
};

export const DailySchedule = () => {
  const timeSlots = generateTimeSlots();

  return (
    <div className="schedule-card">
      <div className="schedule-header">
        <h3>Daily Schedule</h3>
        <span className="schedule-date">
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
      </div>

      <div className="schedule-grid">
        {timeSlots.map((time) => (
          <div key={time} className="time-row">
            
            <div className="time-label">
              <span>{time}</span>
            </div>
            
            <div className="time-slot-content">
              <div className="slot-placeholder"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};