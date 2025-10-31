import React from "react";
import "./FilterBar.css";

const FilterBar = ({ category, setCategory, gender, setGender }) => {
  const categories = ["all", "shoes", "clothes", "eyeglass"];
  const genders = ["all", "men", "women"];

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <h3>Category:</h3>
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filter-group">
        <h3>Gender:</h3>
        {genders.map((gen) => (
          <button
            key={gen}
            className={gender === gen ? "active" : ""}
            onClick={() => setGender(gen)}
          >
            {gen}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
