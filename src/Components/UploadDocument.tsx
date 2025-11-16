import { useState, type FC, useRef } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { fileUploadInitiatedAction } from "../redux/slice/searchSlice";
import { FiCheckCircle } from "react-icons/fi";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { RiUploadCloud2Line } from "react-icons/ri";
import {
  searchLoadingSelector,
  searchMessageSelector,
} from "../redux/selectors/searchSelector";

interface UploadDocumentProps extends ReduxProps {}

const UploadDocument: FC<UploadDocumentProps> = ({
  uploadFile,
  loading,
  message,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  // Drag & Drop handlers
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8 mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Upload Document
      </h2>

      {/* Drag & Drop / File Selector */}
      <div
        ref={dropRef}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-12 cursor-pointer hover:border-blue-400 transition-colors bg-gray-50"
      >
        {!file && (
          <>
            <RiUploadCloud2Line className="text-gray-400 w-10 h-10 mb-2" />
            <p className="text-gray-500 mb-2 text-center">
              Drag & drop your file here or
            </p>
            <label className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-600 transition">
              Browse File
              <input
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </>
        )}

        {file && (
          <div className="flex flex-col items-center bg-green-50 border-2 border-green-300 rounded-xl p-4 w-full relative">
            <button
              onClick={() => setFile(null)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              <IoMdCloseCircleOutline className="w-5 h-5" />
            </button>
            <FiCheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <p className="font-medium text-gray-700 truncate w-full text-center">
              {file.name}
            </p>
            <p className="text-sm text-green-600 mt-1">
              {loading
                ? "Uploading..."
                : message === "Indexed"
                ? "Uploaded successfully!"
                : ""}
            </p>
            {message === "Failed Indexing" && (
              <p className="text-red-600 mt-2 text-sm">{message}</p>
            )}
          </div>
        )}
      </div>

      {/* Upload Button */}
      <div className="mt-6 flex justify-center">
        <button
          disabled={!file}
          className="w-full max-w-48 h-12 rounded-lg text-lg font-semibold bg-blue-500 disabled:bg-blue-300 text-white hover:bg-blue-600 transition disabled:cursor-not-allowed"
          onClick={() => file && uploadFile(file)}
        >
          Upload
        </button>
      </div>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  loading: searchLoadingSelector(state),
  message: searchMessageSelector(state),
});

const mapDispatchToProps = {
  uploadFile: fileUploadInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(UploadDocument);
