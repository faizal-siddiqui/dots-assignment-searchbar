import styles from "./toggle-input.module.scss";

const ToggleInput = ({ checked, onChange, className = "", ...rest }) => {
  return (
    <label
      className={`${styles.toggle_switch} ${
        checked ? styles.enabled : ""
      } ${className}`}
    >
      <div className={styles.toggle_handle}></div>

      <input
        value={checked}
        type="checkbox"
        hidden
        onChange={() => {
          onChange(!checked);
        }}
        {...rest}
      />
    </label>
  );
};

export default ToggleInput;
