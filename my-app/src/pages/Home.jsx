import TodoInput from '../assets/components/TodoInput';
import TodoFilter from '../assets/components/TodoFilter';
import TodoList from '../assets/TodoList/TodoList';

export default function Home() {
  return (
    <>
      <h1>Todo List</h1>
      <TodoInput />
      <TodoFilter />
      <TodoList />
    </>
  );
}
