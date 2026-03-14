import axios from "axios";

const BASE_URL = "http://192.168.88.171:8000";

export interface School {
  id: number;
  name: string;
  region: string;
  district: string;
}

interface SchoolsResponse {
  data: School[];
  meta: {
    pagination: {
      limit: number;
      offset: number;
      total: number;
    };
  };
}

export const fetchSchools = async (): Promise<School[]> => {
  const { data } = await axios.get<SchoolsResponse>(`${BASE_URL}/schools`);
  return data.data;
};
