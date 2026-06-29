import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTodos, createTodo, updateTodo, deleteTodo } from '../api/todos';
import TodoForm from '../components/TodoForm';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    const data = await getAllTodos();
    setTodos(data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (form) => {
    await createTodo(form);
    setShowForm(false);
    load();
  };

  const handleEdit = async (form) => {
    await updateTodo(editTodo.id, form);
    setEditTodo(null);
    load();
  };

  const handleToggle = async (todo) => {
    await updateTodo(todo.id, { ...todo, completed: !todo.completed });
    load();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this todo?')) {
      await deleteTodo(id);
      load();
    }
  };

  const filtered = todos
    .filter(t => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    })
    .filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase())
    );

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className="container">
      <div className="page-header">
        <h2>My Todos</h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>+ Add Todo</button>
      </div>

      <input
        className="search-input"
        placeholder="🔍 Search todos..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-bar">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div style={{ fontSize: 48 }}>📋</div>
          <p>{search ? 'No todos match your search.' : 'No todos here. Add one!'}</p>
        </div>
      ) : (
        filtered.map(todo => (
          <div className="card" key={todo.id}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo)}
                style={{ width: 18, height: 18, marginTop: 3, cursor: 'pointer', flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span
                    className={todo.completed ? 'completed-title' : ''}
                    style={{ fontSize: 16, fontWeight: 500 }}
                  >
                    {todo.title}
                  </span>
                  <span className={`badge badge-${todo.priority}`}>{todo.priority}</span>
                </div>
                <div className="todo-meta">
                  {todo.dueDate && `Due: ${new Date(todo.dueDate).toLocaleDateString()}`}
                  {todo.dueDate && todo.description && ' · '}
                  {todo.description && todo.description.slice(0, 60) + (todo.description.length > 60 ? '...' : '')}
                </div>
              </div>
              <div className="actions">
                <button
                  className="btn-ghost"
                  onClick={() => navigate(`/todo?id=${todo.id}`)}
                >
                  View
                </button>
                <button
                  className="btn-ghost"
                  onClick={() => setEditTodo(todo)}
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      {showForm && (
        <TodoForm
          onSubmit={handleCreate}
          onClose={() => setShowForm(false)}
        />
      )}

      {editTodo && (
        <TodoForm
          initial={editTodo}
          onSubmit={handleEdit}
          onClose={() => setEditTodo(null)}
        />
      )}
    </div>
  );
}

export default TodoList;
