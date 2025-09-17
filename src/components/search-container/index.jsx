import React from "react";
import styles from "./search-container.module.scss";
import SearchWorkspace from "../search-workspace";

const SearchContainer = () => {
  return (
    <div className={styles.container}>
      <SearchWorkspace />
    </div>
  );
};
export default SearchContainer;
