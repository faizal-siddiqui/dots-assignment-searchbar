import { useState } from "react";
import SearchBar from "../search-bar";
import TabNavigation from "../tab-navigation";
import EmptyState from "../empty-state";
import styles from "./search-workspace.module.scss";
import SearchResults from "../search-results";
import { useDebounce } from "../../hooks/useDebounce";
import { LIST_DATA, TABS } from "../../data/index";

// Main SearchWorkspace Component
const SearchWorkspace = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchValue, setSearchValue] = useState("");
  const debounceSearchValue = useDebounce(searchValue, 300);
  const [tabs, setTabs] = useState(TABS);

  const isExpanded = searchValue.length > 0;
  const isLoadingItems = false;

  const handleSearchInput = (e) => {
    setSearchValue(e.target.value);
  };

  const handleClear = () => {
    setSearchValue("");
  };

  const hasResults = searchValue.length > 0 && LIST_DATA.length > 0;

  return (
    <div className={styles.search_workspace}>
      <div data-expanded={isExpanded} className={styles.search_container}>
        <div>
          <SearchBar
            isLoading={isLoadingItems}
            isExpanded={isExpanded}
            value={searchValue}
            onChange={handleSearchInput}
            onClear={handleClear}
          />
        </div>

        {isExpanded && (
          <>
            <TabNavigation
              tabs={tabs}
              setTabs={setTabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
            {hasResults ? (
              <SearchResults
                isLoading={isLoadingItems}
                results={LIST_DATA}
                activeTab={activeTab}
              />
            ) : (
              <EmptyState />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchWorkspace;
