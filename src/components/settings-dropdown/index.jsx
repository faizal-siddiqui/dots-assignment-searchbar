import styles from "./settings-dropdown.module.scss";
import ToggleInput from "../../ui/toggle-input";
import { TABS_TYPES } from "../../data";

// SettingsDropdown Component
const SettingsDropdown = ({ tabs, setTabs, isOpen, onClose }) => {
  console.log(tabs, setTabs, isOpen, onClose);
  if (!isOpen) return null;

  return (
    <>
      <div className={styles.dropdown_overlay} onClick={onClose}></div>
      <div className={styles.settings_dropdown}>
        {tabs
          .filter((option) => option.id != TABS_TYPES.ALL) // Remove All tab
          .map((option) => (
            <div key={option.id} className={styles.dropdown_item}>
              <div className={styles.dropdown_item_content}>
                <option.icon size={16} className={styles.dropdown_icon} />
                <span className={styles.dropdown_label}>{option.label}</span>
              </div>

              <ToggleInput
                checked={option.enabled || false}
                onChange={(isChecked) => {
                  setTabs((prev) => {
                    return prev.map((tab) =>
                      tab.id === option.id
                        ? { ...tab, enabled: isChecked }
                        : tab
                    );
                  });
                }}
              />
            </div>
          ))}
      </div>
    </>
  );
};

export default SettingsDropdown;
