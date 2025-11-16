import instance from "./axios";

export const fetchSearchResults = async (query: string) =>
  instance.get(`/search/${query}`).then((res) => res.data);

export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return instance
    .post("/index", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data);
};
