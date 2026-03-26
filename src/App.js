const { useState, useEffect } = React;

// Mock collaboration service
const CollaborationService = {
  todos: JSON.parse(localStorage.getItem('todos') || '[]'),
  
  getTodos() {
    return this.todos;
  },
  
  addTodo(todo) {
    this.todos.push(todo);
    this.saveTodos();
    return todo;
  },
  
  updateTodo(id, updates) {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos[index] = { ...this.todos[index], ...updates };
      this.saveTodos();
    }
    return this.todos[index];
  },
  
  deleteTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.saveTodos();
  },
  
  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
};

// Generate simple UUID
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Todo Item Component
const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, { text: editText.trim() });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '16px 20px',
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(138, 43, 226, 0.3)',
      borderRadius: '16px',
      marginBottom: '12px',
      boxShadow: '0 8px 32px rgba(138, 43, 226, 0.2)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      animation: 'slideIn 0.5s ease-out',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = '0 12px 40px rgba(138, 43, 226, 0.4)';
      e.target.style.border = '1px solid rgba(138, 43, 226, 0.5)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = '0 8px 32px rgba(138, 43, 226, 0.2)';
      e.target.style.border = '1px solid rgba(138, 43, 226, 0.3)';
    }}>
      <div style={{
        position: 'relative',
        marginRight: '16px'
      }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onUpdate(todo.id, { completed: e.target.checked })}
          style={{
            width: '20px',
            height: '20px',
            accentColor: '#9370db',
            cursor: 'pointer',
            transform: 'scale(1.2)'
          }}
        />
      </div>
      
      {isEditing ? (
        <div style={{ flex: 1, display: 'flex', gap: '12px', alignItems: 'center' }}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            style={{
              flex: 1,
              padding: '12px 16px',
              background: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(138, 43, 226, 0.4)',
              borderRadius: '12px',
              color: '#ffffff',
              fontSize: '16px',
              outline: 'none',
              backdropFilter: 'blur(10px)'
            }}
            autoFocus
          />
          <button onClick={handleSave} style={{...glassButtonStyle, background: 'linear-gradient(135deg, #9370db 0%, #4b0082 100%)'}}>
            ✓
          </button>
          <button onClick={handleCancel} style={{...glassButtonStyle, background: 'linear-gradient(135deg, #dc143c 0%, #8b0000 100%)'}}>
            ✕
          </button>
        </div>
      ) : (
        <>
          <div style={{ flex: 1 }} onClick={() => setIsEditing(true)}>
            <div
              style={{
                fontSize: '16px',
                fontWeight: '600',
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'rgba(255, 255, 255, 0.5)' : '#ffffff',
                marginBottom: '4px',
                transition: 'all 0.3s ease',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
              }}
            >
              {todo.text}
            </div>
            <div style={{ 
              fontSize: '12px', 
              color: 'rgba(255, 255, 255, 0.8)',
              fontWeight: '500',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
            }}>
              Created by {todo.author} • {new Date(todo.createdAt).toLocaleDateString()}
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(todo.id);
            }}
            style={{
              ...glassButtonStyle,
              background: 'linear-gradient(135deg, #dc143c 0%, #8b0000 100%)',
              marginLeft: '12px'
            }}
          >
            🗑️
          </button>
        </>
      )}
    </div>
  );
};

const glassButtonStyle = {
  padding: '12px 20px',
  border: 'none',
  borderRadius: '12px',
  background: 'rgba(0, 0, 0, 0.4)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  border: '1px solid rgba(138, 43, 226, 0.3)',
  color: '#ffffff',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  boxShadow: '0 4px 16px rgba(138, 43, 226, 0.2)',
  textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
};

const primaryButtonStyle = {
  ...glassButtonStyle,
  background: 'linear-gradient(135deg, #9370db 0%, #4b0082 100%)',
  boxShadow: '0 8px 32px rgba(147, 112, 219, 0.4)',
  border: '1px solid rgba(147, 112, 219, 0.5)'
};

const inputStyle = {
  padding: '16px 20px',
  border: 'none',
  borderRadius: '16px',
  background: 'rgba(0, 0, 0, 0.4)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(138, 43, 226, 0.3)',
  color: '#ffffff',
  fontSize: '16px',
  outline: 'none',
  transition: 'all 0.3s ease',
  boxShadow: '0 8px 32px rgba(138, 43, 226, 0.2)'
};

// Main App Component
const App = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTodos(CollaborationService.getTodos());
    
    // Set user name if not set
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
    } else {
      const userName = prompt('Enter your name for collaboration:') || 'Anonymous';
      setCurrentUser(userName);
      localStorage.setItem('currentUser', userName);
    }
  }, []);

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: generateId(),
        text: newTodo.trim(),
        completed: false,
        author: currentUser,
        createdAt: new Date().toISOString()
      };
      
      const addedTodo = CollaborationService.addTodo(todo);
      setTodos([...todos, addedTodo]);
      setNewTodo('');
    }
  };

  const updateTodo = (id, updates) => {
    const updatedTodo = CollaborationService.updateTodo(id, updates);
    setTodos(todos.map(t => t.id === id ? updatedTodo : t));
  };

  const deleteTodo = (id) => {
    CollaborationService.deleteTodo(id);
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  };

  return (
    <div style={{
      maxWidth: '420px',
      margin: '0 auto',
      padding: '20px',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '32px',
        padding: '32px 24px',
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        border: '1px solid rgba(138, 43, 226, 0.4)',
        borderRadius: '24px',
        boxShadow: '0 12px 40px rgba(138, 43, 226, 0.3)',
        animation: 'fadeInUp 0.8s ease-out'
      }}>
        <div style={{
          fontSize: '48px',
          marginBottom: '16px',
          animation: 'pulse 2s infinite'
        }}>
          ✨
        </div>
        <h1 style={{ 
          color: '#ffffff', 
          marginBottom: '12px',
          fontSize: '28px',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #ffffff 0%, #e6e6fa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
        }}>
          Collaborative Todos
        </h1>
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          fontSize: '16px',
          fontWeight: '500',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
        }}>
          Welcome back, <span style={{fontWeight: '700', color: '#e6e6fa'}}>{currentUser}</span>
        </p>
      </div>

      {/* Add Todo */}
      <div style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '32px',
        animation: 'fadeInUp 0.8s ease-out 0.2s both'
      }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="What needs to be done?"
          style={{
            ...inputStyle,
            flex: 1,
            fontSize: '16px'
          }}
          onFocus={(e) => {
            e.target.style.boxShadow = '0 12px 40px rgba(147, 112, 219, 0.4)';
            e.target.style.border = '1px solid rgba(147, 112, 219, 0.6)';
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = '0 8px 32px rgba(138, 43, 226, 0.2)';
            e.target.style.border = '1px solid rgba(138, 43, 226, 0.3)';
          }}
        />
        <button 
          onClick={addTodo} 
          style={{
            ...primaryButtonStyle,
            padding: '16px 24px',
            fontSize: '16px',
            minWidth: '80px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 12px 40px rgba(147, 112, 219, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 32px rgba(147, 112, 219, 0.4)';
          }}
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '24px',
        justifyContent: 'center',
        animation: 'fadeInUp 0.8s ease-out 0.4s both'
      }}>
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              ...glassButtonStyle,
              background: filter === f 
                ? 'linear-gradient(135deg, #9370db 0%, #4b0082 100%)' 
                : 'rgba(0, 0, 0, 0.3)',
              color: '#ffffff',
              fontWeight: filter === f ? '700' : '600',
              boxShadow: filter === f 
                ? '0 8px 32px rgba(147, 112, 219, 0.4)' 
                : '0 4px 16px rgba(138, 43, 226, 0.2)',
              textTransform: 'capitalize',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
            }}
            onMouseEnter={(e) => {
              if (filter !== f) {
                e.target.style.background = 'rgba(0, 0, 0, 0.5)';
                e.target.style.border = '1px solid rgba(138, 43, 226, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (filter !== f) {
                e.target.style.background = 'rgba(0, 0, 0, 0.3)';
                e.target.style.border = '1px solid rgba(138, 43, 226, 0.3)';
              }
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        padding: '20px',
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(138, 43, 226, 0.3)',
        borderRadius: '16px',
        marginBottom: '24px',
        boxShadow: '0 8px 32px rgba(138, 43, 226, 0.2)',
        animation: 'fadeInUp 0.8s ease-out 0.6s both'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', marginBottom: '4px', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            {stats.total}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)', fontWeight: '600', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Total
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#dda0dd', marginBottom: '4px', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            {stats.active}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)', fontWeight: '600', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Active
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#98fb98', marginBottom: '4px', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            {stats.completed}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)', fontWeight: '600', textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Done
          </div>
        </div>
      </div>

      {/* Todo List */}
      <div style={{ animation: 'fadeInUp 0.8s ease-out 0.8s both' }}>
        {filteredTodos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 40px',
            color: 'rgba(255, 255, 255, 0.8)',
            background: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(138, 43, 226, 0.2)',
            borderRadius: '20px',
            fontSize: '16px',
            fontWeight: '600',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.5 }}>
              {filter === 'all' ? '📝' : filter === 'active' ? '⏳' : '✅'}
            </div>
            {filter === 'all' ? 'No todos yet. Create your first one!' : `No ${filter} todos.`}
          </div>
        ) : (
          filteredTodos.map((todo, index) => (
            <div key={todo.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <TodoItem
                todo={todo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            </div>
          ))
        )}
      </div>

      {/* User Management */}
      <div style={{
        marginTop: '32px',
        textAlign: 'center',
        animation: 'fadeInUp 0.8s ease-out 1s both'
      }}>
        <button
          onClick={() => {
            const newUser = prompt('Change your name:', currentUser);
            if (newUser && newUser.trim()) {
              setCurrentUser(newUser.trim());
              localStorage.setItem('currentUser', newUser.trim());
            }
          }}
          style={{
            ...glassButtonStyle,
            background: 'rgba(0, 0, 0, 0.3)',
            fontSize: '14px',
            fontWeight: '600'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.5)';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.border = '1px solid rgba(138, 43, 226, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.3)';
            e.target.style.transform = 'translateY(0)';
            e.target.style.border = '1px solid rgba(138, 43, 226, 0.3)';
          }}
        >
          👤 Switch User
        </button>
      </div>
    </div>
  );
};

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));