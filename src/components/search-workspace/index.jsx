import { useEffect, useMemo, useState } from "react";
import SearchBar from "../search-bar";
import TabNavigation from "../tab-navigation";
import EmptyState from "../empty-state";
import styles from "./search-workspace.module.scss";
import SearchResults from "../search-results";
import { useDebounce } from "../../hooks/useDebounce";
import { LIST_DATA, TABS, TABS_TYPES } from "../../data/index";
import SearchResultItemSkeleton from "../search-results/skeleton";

// Main SearchWorkspace Component
const SearchWorkspace = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchValue, setSearchValue] = useState("");
  const debounceSearchValue = useDebounce(searchValue, 1000);
  const [tabs, setTabs] = useState(TABS);

  const isExpanded = searchValue.length > 0;
  const isLoadingItems =
    searchValue.length > 0 && searchValue != debounceSearchValue;

  const handleSearchInput = (e) => {
    setSearchValue(e.target.value);
  };

  const handleClear = () => {
    setSearchValue("");
  };

  // Filter results based on debounced search value
  const results = useMemo(() => {
    if (debounceSearchValue.length === 0) return [];
    const lowercasedValue = debounceSearchValue.toLowerCase();

    return LIST_DATA.filter((item) =>
      item.name.toLowerCase().includes(lowercasedValue)
    );
  }, [debounceSearchValue]);

  // Update tab counts whenever results change
  useEffect(() => {
    setTabs((tab) => {
      return tab.map((t) => {
        if (t.id === TABS_TYPES.ALL) {
          return { ...t, count: results.length };
        } else {
          const count = results.filter((item) => item.type === t.id).length;
          return { ...t, count };
        }
      });
    });
  }, [results]);

  const hasResults =
    searchValue.length > 0 &&
    ((activeTab === TABS_TYPES.ALL && results.length > 0) ||
      results.filter((item) => item.type === activeTab).length > 0);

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

            {isLoadingItems ? (
              <div className={styles.loading_container}>
                <SearchResultItemSkeleton />
                <SearchResultItemSkeleton />
                <SearchResultItemSkeleton />
                <SearchResultItemSkeleton />
                <SearchResultItemSkeleton />
              </div>
            ) : (
              <>
                {hasResults ? (
                  <SearchResults
                    isLoading={isLoadingItems}
                    results={results}
                    activeTab={activeTab}
                    searchValue={debounceSearchValue}
                  />
                ) : (
                  <EmptyState />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchWorkspace;
