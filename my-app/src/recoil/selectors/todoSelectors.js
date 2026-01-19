import { selector } from 'recoil';
import { todoListState, todoListFilterState } from '../atoms/todoAtoms';

export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filter = get(todoListFilterState);
    const list = get(todoListState);

    switch (filter) {
      case 'Show Completed':
        return list.filter((item) => item.completed);
      case 'Show Pending':
        return list.filter((item) => !item.completed);
      default:
        return list;
    }
  },
});

export const todoCountState = selector({
  key: 'todoCountState',
  get: ({ get }) => {
    const todos = get(todoListState);
    return todos.length;
  },
});
export const completedTodoCountState = selector({
  key: 'completedTodoCountState',
  get: ({ get }) => {
    const todos = get(todoListState);
    return todos.filter((todo) => todo.completed).length;
  },
});