import axios from "axios";
import type { IPLocation } from "../types/locationTypes";

const API_KEY = import.meta.env.VITE_API_KEY;

const api = axios.create({
  baseURL: "https://geo.ipify.org/api/v2/"
})


export const getlocationIp = async (ipOrDomain ?: string): Promise<IPLocation> => {
  const response = await api.get<IPLocation>("/country,city", {
    params: {
      apiKey: API_KEY,
      ipAddress :ipOrDomain,
      domain: ipOrDomain, 
    }
  })

  return response.data;

}
