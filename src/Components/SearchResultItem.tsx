import { FC } from "react";
import { IndividualSearchResult } from "../models/search";

interface SearchResultItemProps {
  doc: IndividualSearchResult;
}

const SearchResultItem: FC<SearchResultItemProps> = ({ doc }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-gray-200 p-6 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors">
          {doc.title}
        </h3>
        <span className="text-sm font-medium bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {Math.round(doc.similarity * 100)}%
        </span>
      </div>
      <p className="mt-3 text-gray-600 text-sm line-clamp-4">
        {doc.content.length > 200
          ? doc.content.slice(0, 200) + "..."
          : doc.content}
      </p>
      {doc.fileUploadUrl && (
        <a
          href={doc.fileUploadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-blue-600 font-medium hover:underline text-sm"
        >
          View Uploaded File
        </a>
      )}
    </div>
  );
};

export default SearchResultItem;
