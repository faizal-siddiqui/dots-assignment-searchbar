import { TABS_TYPES } from "../../data";
import SearchResultItem from "./item";
import styles from "./search-results.module.scss";
import SearchResultItemSkeleton from "./skeleton";
const SearchResults = ({ isLoading, results, activeTab, searchValue }) => {
  const filteredResults = results.filter((item) => {
    if (activeTab === TABS_TYPES.ALL) return true;

    const allTyoesArr = Object.values(TABS_TYPES);

    for (let i = 0; i < allTyoesArr.length; i++) {
      if (activeTab === allTyoesArr[i]) {
        if (activeTab === item.type) return true;
      }
    }

    return false;
  });

  return (
    <div className={styles.search_results}>
      {isLoading ? (
        <>
          <SearchResultItemSkeleton />
          <SearchResultItemSkeleton />
          <SearchResultItemSkeleton />
          <SearchResultItemSkeleton />
          <SearchResultItemSkeleton />
        </>
      ) : (
        <>
          {filteredResults.map((item, index) => (
            <SearchResultItem
              key={index}
              item={item}
              searchValue={searchValue}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default SearchResults;
