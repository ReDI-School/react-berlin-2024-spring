import { useState } from "react";
import styles from "./SearchField.module.css";

const SearchField = ({ filterDishes }) => {
  const [searchClasses, setSearchClasses] = useState([styles.search]);

  const handleOnChange = (event) => {
    filterDishes(event.target.value);
  };

  const handleMouseEnter = () => {
    setSearchClasses((prev) =>
      prev.includes(styles.mouseEnterBorder)
        ? prev
        : [...prev, styles.mouseEnterBorder]
    );
  };

  const handleMouseLeave = () => {
    setSearchClasses((prev) =>
      prev.filter((c) => c !== styles.mouseEnterBorder)
    );
  };

  const handleFocus = () => {
    setSearchClasses((prev) =>
      prev.includes(styles.focusedBorder)
        ? prev
        : [...prev, styles.focusedBorder]
    );
  };

  const handleBlur = () => {
    setSearchClasses((prev) =>
      prev.filter((c) => c !== styles.focusedBorder)
    );
  };

  return (
    <div className={styles.wrapper}>
      <input
        className={searchClasses.join(" ")}
        placeholder="Filter dishes..."
        type="text"
        onChange={handleOnChange}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </div>
  );
};

export default SearchField;
