import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../../recoil/atoms/todoAtoms';
import styles from './TodoInput.module.css';

export default function TodoInput() {
  const [text, setText] = useState('');
  const setTodos = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos((oldTodos) => [
      ...oldTodos,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);

    setText('');
  };

  return (
    <div className={styles.container}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}
