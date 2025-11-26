import React, { useState, useEffect } from 'react';
import { initialTodos } from '../data/todos';

const TodoList = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    } else {
      // We need to structure the initial state to track sub-tasks
      const initialState = initialTodos.map(day => ({
        ...day,
        tasks: day.tasks.map(task => ({ text: task, completed: false }))
      }));
      setTodos(initialState);
    }
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos]);

  const handleSubtaskChange = (dayId, taskIndex) => {
    const newTodos = todos.map(day => {
      if (day.id === dayId) {
        const updatedTasks = day.tasks.map((task, index) => {
          if (index === taskIndex) {
            return { ...task, completed: !task.completed };
          }
          return task;
        });
        return { ...day, tasks: updatedTasks };
      }
      return day;
    });
    setTodos(newTodos);
  };

  return (
    <div>
      <h2>🗓️ Календарь подготовки</h2>
      <div className="accordion" id="todoAccordion">
        {todos.map((day, dayIndex) => (
          <div className="accordion-item" key={day.id}>
            <h2 className="accordion-header" id={`heading${day.id}`}>
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${day.id}`}
                aria-expanded="false"
                aria-controls={`collapse${day.id}`}
              >
                <strong>{day.day}:</strong>&nbsp;{day.title}
              </button>
            </h2>
            <div
              id={`collapse${day.id}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${day.id}`}
              data-bs-parent="#todoAccordion"
            >
              <div className="accordion-body">
                <ul className="list-group">
                  {day.tasks.map((task, taskIndex) => (
                    <li className="list-group-item" key={taskIndex}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={`day${day.id}-task${taskIndex}`}
                          checked={task.completed}
                          onChange={() => handleSubtaskChange(day.id, taskIndex)}
                        />
                        <label
                          className={`form-check-label ${task.completed ? 'text-muted' : ''}`}
                          htmlFor={`day${day.id}-task${taskIndex}`}
                          style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                        >
                          {task.text}
                        </label>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
