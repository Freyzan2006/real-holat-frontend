export interface School {
  id: number;
  uid: number;
  region: string;
  district: string;
  name: string;
  nameRu: string;
  nameEn: string;
  inn: string;
  shift: number;
  internet: string;
  internetConnectionType: string;
  wallMaterial: string;
  sportHallStatus: string;
  activityHallStatus: string;
  canteenStatus: string;
  electricityDuringDay: string;
  drinkingWaterSource: string;
  indoorWater: string;
  capacity: number;
  totalStudents: number;
  updatedAt: string;
  constructionYear: string;
  parentCode: number;
  code: number;
  capitalRepair: string;
  neighborhoodId: number | null;
  color: string | null;
}

export const REVIEW_STATUSES = [
  "PENDING",
  "IDENTIFIED",
  "PARTIALLY_FIXED",
  "FIXED",
] as const;

export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export interface Review {
  id: number;
  schoolId: number;
  userId: string;
  comment: string;
  satisfied: boolean;
  status: ReviewStatus;
  photos: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateReviewPayload {
  comment: string;
  satisfied: boolean;
  photos?: File[];
}

export interface SchoolsQueryParams {
  limit?: number;
  offset?: number;
  uid?: number;
  region?: string;
  district?: string;
  name?: string;
  nameRu?: string;
  nameEn?: string;
  inn?: string;
}

export interface SchoolsFilterValues {
  region: string;
  inn: string;
}

export interface ReviewsQueryParams {
  limit?: number;
  offset?: number;
  status?: ReviewStatus;
}
