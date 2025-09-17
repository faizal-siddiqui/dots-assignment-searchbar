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

const TabNavigation = ({
  tabs,
  setTabs,
  activeTab,
  onTabChange,
  searchResults,
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // const getCounts = () => {
  //   if (!searchResults)
  //     return { all: 0, files: 0, people: 0, chats: 0, lists: 0 };

  //   const files = searchResults.filter((item) => item.type === "file").length;
  //   const people = searchResults.filter(
  //     (item) => item.type === "person"
  //   ).length;
  //   const chats = 100;
  //   const lists = 0;

  //   return {
  //     all: searchResults.length,
  //     files,
  //     people,
  //     chats,
  //     lists,
  //   };
  // };

  // const counts = getCounts();

  // const tabs = [
  //   { id: "all", label: "All", count: counts.all },
  //   { id: "files", label: "Files", count: counts.files, icon: Paperclip },
  //   { id: "people", label: "People", count: counts.people, icon: Users },
  //   {
  //     id: "chats",
  //     label: "Chats",
  //     count: counts.chats,
  //     icon: MessageCircleCode,
  //   },
  //   { id: "lists", label: "Lists", count: counts.lists, icon: ListCollapse },
  // ];

  return (
    <div className={styles.tab_navigation}>
      <div className={styles.tabs_container}>
        {tabs
          .filter((tab) => tab.enabled) // show only enabled tabs
          .map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`${styles.tab_button} ${
                  activeTab === tab.id ? styles.active : ""
                }`}
                onClick={() => onTabChange(tab.id)}
              >
                {Icon && <Icon size={16} />}
                <span className={styles.tab_label}>{tab.label}</span>
                <AnimatedCounter value={tab.count || 0} />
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
