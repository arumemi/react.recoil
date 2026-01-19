
import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../../recoil/selectors/todoSelectors';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

export default function TodoList() {
  const todos = useRecoilValue(filteredTodoListState);

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
