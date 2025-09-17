import { Search } from "lucide-react";
import styles from "./empty-state.module.scss";

const EmptyState = () => {
  return (
    <div className={styles.empty_state}>
      <div className={styles.empty_state_content}>
        <div className={styles.search_illustration}>
          <Search size={64} />
        </div>
        <h2 className={styles.empty_state_title}>Search everything</h2>
        <p className={styles.empty_state_description}>
          Find files, people, and lists across your entire workspace.
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
