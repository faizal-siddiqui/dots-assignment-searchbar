import { Search, Loader2 } from "lucide-react";
import styles from "./search-bar.module.scss";
import QuickAccess from "./quick-access";
import KeyboardAccess from "../keyboard-access";

const SearchBar = ({ isLoading, isExpanded, onClear, ...rest }) => {
  return (
    <div className={styles.search_bar}>
      <div className={styles.search_input_container}>
        {isLoading ? (
          <Loader2 className={`${styles.icon} ${styles.spin}`} size={20} />
        ) : (
          <Search className={styles.search_icon} size={20} />
        )}

        <input
          id="search-input"
          type="text"
          placeholder="Searching is easier..."
          className={styles.search_input}
          {...rest}
        />

        <div className={styles.right_container}>
          {isExpanded ? (
            <button className={styles.clear_button} onClick={onClear}>
              Clear
            </button>
          ) : (
            <QuickAccess />
          )}
        </div>
      </div>

      <KeyboardAccess />
    </div>
  );
};

export default SearchBar;
