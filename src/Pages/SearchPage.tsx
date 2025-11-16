import { FC } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import SearchResultItem from "../Components/SearchResultItem";
import SearchBar from "../Components/SearchBar";
import UploadDocument from "../Components/UploadDocument";
import { searchedKeywordResultsMapSelector } from "../redux/selectors/searchSelector";

const SearchPage: FC<ReduxProps> = ({ searchResults }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-linear-to-r from-blue-100 to-blue-50 py-12 px-4 shadow-md">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-700 text-center">
            Find Documents, Campaigns & Assets Instantly
          </h1>
          <p className="text-gray-600 text-center max-w-2xl">
            Search your uploaded documents efficiently. Get relevant results
            with a single click.
          </p>
          <SearchBar />
        </div>
      </div>
      <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {searchResults?.length === 0 && (
          <p className="text-gray-500 col-span-full text-center mt-6">
            No search results yet. Try typing something above.
          </p>
        )}
        {searchResults?.map((result) => (
          <SearchResultItem key={result.id} doc={result} />
        ))}
      </div>
      <div className="mt-12 mb-12">
        <UploadDocument />
      </div>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  searchResults: searchedKeywordResultsMapSelector(state),
});

const connector = connect(mapStateToProps);
type ReduxProps = ConnectedProps<typeof connector>;
export default connector(SearchPage);
