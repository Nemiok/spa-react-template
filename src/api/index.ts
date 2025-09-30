// API client and adapters will be implemented here
// This is a placeholder for future API integration

// Base API client class for future implementation
export class ApiClient {
  private _strBaseUrl: string

  constructor(strBaseUrl: string) {
    this._strBaseUrl = strBaseUrl
  }

  public get strBaseUrl(): string {
    return this._strBaseUrl
  }

  // Future implementation will include HTTP methods
  // get, post, put, delete, etc.
}

// Re-export types for convenience when needed
// export type { IApiResponse, IApiError } from './types'
