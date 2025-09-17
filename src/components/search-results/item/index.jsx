import { useState } from "react";
import {
  Folder,
  Image,
  Play,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";
import styles from "./search-result-item.module.scss";
import { TABS_TYPES } from "../../../data";

const SearchResultItem = ({ item, searchValue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.link || window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500); // hide tooltip after 1.5s
  };

  const handleOpenTab = (e) => {
    e.stopPropagation();
    window.open(item.link || "#", "_blank");
  };

  return (
    <div className={styles.search_result_item}>
      <div className={styles.item_avatar}>
        {item.type === TABS_TYPES.PEOPLE ? (
          <div className={styles.avatar_container}>
            <img
              src={item.avatar}
              alt={item.name}
              className={styles.avatar_image}
              width={40}
              height={40}
            />
            <div className={`${styles.status_indicator} ${item.status}`}></div>
          </div>
        ) : (
          <>{item.icon && <item.icon />}</>
        )}
      </div>

      <div className={styles.item_content}>
        <div className={styles.item_name}>
          {item.name
            .split(new RegExp(`(${searchValue})`, "gi"))
            .map((part, index) =>
              part.toLowerCase() === searchValue.toLowerCase() ? (
                <span key={index} className={styles.highlight}>
                  {part}
                </span>
              ) : (
                part
              )
            )}
        </div>
        <div className={styles.item_details}>{item.details}</div>
      </div>

      {/* Hover actions */}
      <div className={styles.item_actions}>
        <div className={styles.tooltip_wrapper}>
          <button onClick={handleCopyLink} className={styles.action_button}>
            <LinkIcon size={16} />
          </button>
          {copied && <div className={styles.tooltip}>Link copied!</div>}
        </div>
        <button onClick={handleOpenTab} className={styles.action_button}>
          <ExternalLink size={16} />
          <span className={styles.new_tab_label}>New Tab</span>
        </button>
      </div>
    </div>
  );
};

export default SearchResultItem;
