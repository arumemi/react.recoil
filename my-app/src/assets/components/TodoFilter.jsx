import { useRecoilState, useRecoilValue } from 'recoil';
import { todoListFilterState } from '../../recoil/atoms/todoAtoms';
import { todoCountState, completedTodoCountState } from '../../recoil/selectors/todoSelectors';
import styles from './TodoFilter.module.css';

export default function TodoFilter() {
  const [filter, setFilter] = useRecoilState(todoListFilterState);
  const totalCount = useRecoilValue(todoCountState);
  const completedCount = useRecoilValue(completedTodoCountState);
  const pendingCount = totalCount - completedCount;

  const updateFilter = (filterType) => {
    setFilter(filterType);
  };

  return (
    <div className={styles.filterContainer}>
      <button
        className={filter === 'Show All' ? styles.active : ''}
        onClick={() => updateFilter('Show All')}
      >
        TODO ({totalCount})
      </button>
      <button
        className={filter === 'Show Completed' ? styles.active : ''}
        onClick={() => updateFilter('Show Completed')}
      >
            Concluído({completedCount})
      </button>
      <button
        className={filter === 'Show Pending' ? styles.active : ''}
        onClick={() => updateFilter('Show Pending')}
      >
        Pendente ({pendingCount})
      </button>
    </div>
  );
}
