export interface MlReadinessResponse {
  fleet_readiness_score: number;
  readiness_band: string;
}

export interface MlRecommendationResponse {
  recommendations: any[];
  deployment?: any;
}

export interface MlDeploymentInfoResponse {
  available: boolean;
  [key: string]: any;
}

export interface MlSupportedCitiesResponse {
  cities: string[];
}

export interface MlBatteryProjectionResponse {
  [key: string]: any;
}

export interface MlTcoComparisonResponse {
  summary: any;
  yearly: any;
  [key: string]: any;
}
