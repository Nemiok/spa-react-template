// API-specific types - used only within the api folder

export interface IApiResponse<T> {
  data: T
  bSuccess: boolean
  strMessage?: string
}

export interface IApiError {
  strMessage: string
  nStatus: number
}

export interface ILoginRequest {
  strEmail: string
  strPassword: string
}

export interface ILoginResponse {
  strToken: string
  objUser: {
    strId: string
    strName: string
    strEmail: string
  }
}

export interface IRefreshTokenRequest {
  strRefreshToken: string
}

export interface IRefreshTokenResponse {
  strToken: string
  strRefreshToken: string
}
