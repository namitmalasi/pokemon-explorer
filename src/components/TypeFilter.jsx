const types = [
  "all",
  "fire",
  "water",
  "grass",
  "electric",
  "psychic",
  "dragon",
  "ghost",
  "ice",
  "dark",
  "fairy",
  "fighting",
  "poison",
  "ground",
  "rock",
  "bug",
  "flying",
  "normal",
  "steel",
];

function TypeFilter({ selectedType, onTypeChange }) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Filter by type</h2>

        <span className="text-xs text-slate-400">
          {selectedType === "all" ? "All Pokémon" : selectedType}
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {types.map((type) => {
          const active = selectedType === type;

          return (
            <button
              key={type}
              type="button"
              onClick={() => onTypeChange(type)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                active
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TypeFilter;
