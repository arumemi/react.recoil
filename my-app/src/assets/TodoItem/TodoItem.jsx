import { useRecoilState } from 'recoil';
import { todoListState } from '../../recoil/atoms/todoAtoms';
import styles from './TodoItem.module.css';

export default function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todoListState);

  const toggleTodo = () => {
    setTodos(
      todos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = () => {
    setTodos(todos.filter((t) => t.id !== todo.id));
  };

  return (
    <li className={styles.item}>
      <span
        onClick={toggleTodo}
        className={todo.completed ? styles.done : ''}
      >
        {todo.text}
      </span>
      <button onClick={deleteTodo}>✕</button>
    </li>
  );
}
