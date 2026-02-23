import axios from "axios";
import { TranscriptResponse } from "../types/transcript";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "",
  headers: {
    "Content-Type": "application/json"
  },
});

export const transcribeCobol = async (
  cobolCode: string,
  language: string
): Promise<TranscriptResponse> => {
  const response = await api.post(
    "/migrate",
    {
      code: cobolCode
    },
    {
      headers: {
        "x-api-key": process.env.REACT_APP_API_KEY
      }
    }
  );

  return response.data;
};

export const transcribeCobolFile = async (
  file: File,
  language: string
): Promise<TranscriptResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/migrate/file", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      "x-api-key": process.env.REACT_APP_API_KEY
    },
  });

  return response.data;
};