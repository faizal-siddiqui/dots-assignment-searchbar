import {
  Grid,
  Paperclip,
  ListCollapse,
  Users,
  MessageCircleCode,
  List,
  Settings,
} from "lucide-react";
import styles from "./tab-navigation.module.scss";
import { useState } from "react";
import SettingsDropdown from "../settings-dropdown";
import AnimatedCounter from "../../ui/animation-counter";

const TabNavigation = ({ tabs, setTabs, activeTab, onTabChange }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className={styles.tab_navigation}>
      <div className={styles.tabs_container}>
        {tabs
          .filter((tab) => tab.enabled) // show only enabled tabs
          .map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                className={`${styles.tab_button} ${
                  isActive ? styles.active : ""
                }`}
                onClick={() => onTabChange(tab.id)}
              >
                {Icon && (
                  <Icon size={16} color={isActive ? "#000" : "#6b7280"} />
                )}
                <span className={styles.tab_label}>{tab.label}</span>
                <AnimatedCounter value={tab.count || 0} duration={200} />
              </button>
            );
          })}
      </div>

      <div className={styles.settings_container}>
        <button
          data-rotate
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
          className={`${styles.settings_button} ${
            isSettingsOpen ? styles.rotate : ""
          }`}
        >
          <Settings size={20} />
        </button>

        <SettingsDropdown
          tabs={tabs}
          setTabs={setTabs}
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      </div>
    </div>
  );
};

export default TabNavigation;
