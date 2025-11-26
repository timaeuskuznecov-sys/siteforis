import React from 'react';
import TodoList from './components/TodoList';
import ReadingList from './components/ReadingList';

function App() {
  return (
    <div className="container mt-4">
      <header className="text-center mb-5">
        <h1>План подготовки к сочинению</h1>
        <p className="lead">Отслеживайте свой прогресс и будьте готовы к экзамену!</p>
      </header>
      <main>
        <div className="row">
          <div className="col-md-7">
            <TodoList />
          </div>
          <div className="col-md-5">
            <ReadingList />
          </div>
        </div>
      </main>
      <footer className="text-center mt-5 mb-3 text-muted">
        <small>Удачи на экзамене!</small>
      </footer>
    </div>
  );
}

export default App;