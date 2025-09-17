import { useEffect } from "react";

const KeyboardAccess = () => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key && e.key.toLowerCase() === "s") {
        setTimeout(() => {
          const searchInput = document.getElementById("search-input");
          const isFocused = document.activeElement === searchInput;

          if (searchInput && !isFocused) {
            e.preventDefault();
            searchInput.focus();
          }
        }, 0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
};

export default KeyboardAccess;
