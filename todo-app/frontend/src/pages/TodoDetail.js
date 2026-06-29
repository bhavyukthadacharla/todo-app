import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { getTodoById, updateTodo, deleteTodo } from '../api/todos';
import TodoForm from '../components/TodoForm';

function TodoDetail() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const load = async () => {
    if (!id) return navigate('/');
    const data = await getTodoById(id);
    if (data.message) return navigate('/');
    setTodo(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [id]);

  const handleToggle = async () => {
    await updateTodo(id, { ...todo, completed: !todo.completed });
    load();
  };

  const handleEdit = async (form) => {
    await updateTodo(id, form);
    setEditing(false);
    load();
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this todo?')) {
      await deleteTodo(id);
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p style={{ color: '#6b7280' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to all todos</Link>

      <div className="card" style={{ padding: '28px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2
              className={todo.completed ? 'completed-title' : ''}
              style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}
            >
              {todo.title}
            </h2>
            <span className={`badge badge-${todo.priority}`}>{todo.priority} priority</span>
          </div>
          <div className="actions">
            <button
              className={todo.completed ? 'btn-ghost' : 'btn-success'}
              onClick={handleToggle}
            >
              {todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
            <button className="btn-ghost" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        </div>

        <hr style={{ margin: '24px 0', borderColor: '#e5e7eb' }} />

        <div>
          <p className="detail-label">Description</p>
          <p className="detail-value">
            {todo.description || <span style={{ color: '#9ca3af' }}>No description provided.</span>}
          </p>

          <p className="detail-label">Status</p>
          <p className="detail-value">
            {todo.completed
              ? <span style={{ color: '#16a34a', fontWeight: 500 }}>✅ Completed</span>
              : <span style={{ color: '#ca8a04', fontWeight: 500 }}>🕐 Pending</span>
            }
          </p>

          <p className="detail-label">Due Date</p>
          <p className="detail-value">
            {todo.dueDate
              ? new Date(todo.dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
              : <span style={{ color: '#9ca3af' }}>No due date set.</span>
            }
          </p>

          <p className="detail-label">Created At</p>
          <p className="detail-value">
            {new Date(todo.createdAt).toLocaleString()}
          </p>

          <p className="detail-label">Last Updated</p>
          <p className="detail-value" style={{ marginBottom: 0 }}>
            {new Date(todo.updatedAt).toLocaleString()}
          </p>
        </div>
      </div>

      {editing && (
        <TodoForm
          initial={todo}
          onSubmit={handleEdit}
          onClose={() => setEditing(false)}
        />
      )}
    </div>
  );
}

export default TodoDetail;
