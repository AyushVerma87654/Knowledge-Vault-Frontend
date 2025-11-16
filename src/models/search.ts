export type IndividualSearchResult = {
  id: string;
  title: string;
  content: string;
  fileUploadUrl: string;
  similarity: number;
};
export type SearchResults = Record<string, IndividualSearchResult>;
export type SearchResultsMap = IndividualSearchResult[];

export type SearchResultsResponse = { searchResults: SearchResultsMap };
