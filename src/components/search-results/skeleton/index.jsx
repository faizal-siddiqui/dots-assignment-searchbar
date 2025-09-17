import styles from "./search-result-skeleton.module.scss";

const SearchResultItemSkeleton = () => {
  return (
    <div className={`${styles.search_result_item} ${styles.skeleton}`}>
      <div className={styles.item_avatar}>
        <div className={styles.skeleton_avatar}></div>
      </div>

      <div className={styles.item_content}>
        <div className={styles.skeleton_line} style={{ width: "60%" }}></div>
        <div className={styles.skeleton_line} style={{ width: "40%" }}></div>
      </div>
    </div>
  );
};

export default SearchResultItemSkeleton;
