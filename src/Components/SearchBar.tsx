import { useState, type FC } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { getSearchResultsInitiatedAction } from "../redux/slice/searchSlice";

interface SearchBarProps extends ReduxProps {}

const SearchBar: FC<SearchBarProps> = ({ initiateSearch }) => {
  const [query, setQuery] = useState("");

  return (
    <div className="w-full flex flex-col items-center justify-center gap-8 p-4 bg-white shadow">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && initiateSearch(query)}
        className="w-full max-w-80 focus:outline-none rounded-md border-2 px-3 h-12 focus:border-blue-500 cursor-pointer"
        placeholder="Search documents, campaigns, assets..."
      />
      <button
        disabled={!query}
        onKeyDown={(e) => e.key === "Enter" && initiateSearch(query.trim())}
        onClick={() => initiateSearch(query.trim())}
        className="w-full max-w-48 h-12 rounded-lg text-lg font-semibold text-white bg-blue-500 disabled:bg-blue-300 cursor-pointer disabled:cursor-not-allowed"
      >
        Search
      </button>
    </div>
  );
};

const mapStateToProps = (_state: AppState) => ({});

const mapDispatchToProps = {
  initiateSearch: getSearchResultsInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);

type ReduxProps = ConnectedProps<typeof connector>;

export default connector(SearchBar);
