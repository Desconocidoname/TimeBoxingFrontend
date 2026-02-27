import { useState } from 'react';
import { useTaskStore } from "../../../store/useTaskStore";
import { TaskItem } from './TaskItem';
import './BrainDump.css';

export const BrainDump = () => {
    const [newTask, setNewTask] = useState('');
    
    const braindump = useTaskStore((state) => state.braindump);
    const addBrainDumpTask = useTaskStore((state) => state.addBrainDumpTask);
    const removeBrainDumpTask = useTaskStore((state) => state.removeBrainDumpTask);

    const handleAdd = (e) => {
        if (e.key === 'Enter' || e.type === 'click') {
            if (newTask.trim()) {
                addBrainDumpTask(newTask);
                setNewTask(''); 
            }
        }
    };

    return (
        <div className="braindump-card">
            <h3>Brain Dump</h3>
            
            <div className="braindump-input-group">
                <input 
                    type="text" 
                    className="form-input" 
                    placeholder="¿Qué tienes en mente?"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={handleAdd}
                />
                <button className="btn-primary" style={{width: 'auto'}} onClick={handleAdd}>
                    +
                </button>
            </div>

            <div className="braindump-list">
                {braindump.map((task) => (
                    <TaskItem 
                        key={task.id} 
                        task={task} 
                        onDelete={removeBrainDumpTask} 
                    />
                ))}
                
                {braindump.length === 0 && (
                    <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>No hay tareas pendientes.</p>
                )}
            </div>
        </div>
    );
};