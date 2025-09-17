import styles from "./quick-access.module.scss";

export default function QuickAccess() {
  return (
    <div className={styles.right}>
      <kbd className={styles.shortcut}>s</kbd>
      <span className={styles.label}>quick access</span>
    </div>
  );
}
