'use client';

import { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const addTodo = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInputValue('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-5xl font-thin text-center text-indigo-400 mb-8 tracking-widest uppercase">
          Todos
        </h1>

        {/* Input */}
        <div className="bg-white shadow-md rounded-lg mb-4 flex items-center px-4 py-3">
          <button
            onClick={() => {
              if (todos.length === 0) return;
              const allCompleted = todos.every(t => t.completed);
              setTodos(todos.map(t => ({ ...t, completed: !allCompleted })));
            }}
            className="text-gray-300 hover:text-gray-500 mr-3 text-xl"
            title="Toggle all"
          >
            &#8964;
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === 'Enter') addTodo();
            }}
            placeholder="What needs to be done?"
            className="flex-1 text-gray-700 text-lg outline-none placeholder-gray-300"
          />
          <button
            onClick={addTodo}
            className="ml-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold px-3 py-1 rounded-md transition-colors"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        {filteredTodos.length > 0 && (
          <div className="bg-white shadow-md rounded-lg overflow-hidden mb-0">
            <ul>
              {filteredTodos.map((todo, index) => (
                <li
                  key={todo.id}
                  className={`flex items-center px-4 py-3 group ${
                    index < filteredTodos.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 rounded-full border-2 border-gray-300 cursor-pointer accent-indigo-500 mr-3 flex-shrink-0"
                  />
                  <span
                    className={`flex-1 text-gray-700 text-base ${
                      todo.completed ? 'line-through text-gray-400' : ''
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="ml-2 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-lg font-bold"
                    title="Delete todo"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-t border-gray-100 text-sm text-gray-400">
              <span>{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
              <div className="flex gap-1">
                {(['all', 'active', 'completed'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2 py-0.5 rounded capitalize transition-colors ${
                      filter === f
                        ? 'border border-indigo-300 text-indigo-500'
                        : 'hover:text-gray-600'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                onClick={clearCompleted}
                className="hover:text-gray-600 transition-colors"
              >
                Clear completed
              </button>
            </div>
          </div>
        )}

        {filteredTodos.length === 0 && todos.length === 0 && (
          <div className="text-center text-gray-400 mt-8">
            <p className="text-lg">No todos yet!</p>
            <p className="text-sm mt-1">Add a task above to get started.</p>
          </div>
        )}

        {filteredTodos.length === 0 && todos.length > 0 && (
          <div className="text-center text-gray-400 mt-8">
            <p className="text-lg">No {filter} todos.</p>
          </div>
        )}
      </div>
    </div>
  );
}
