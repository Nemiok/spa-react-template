// Shared types - used across multiple parts of the application

export interface IUser {
  strId: string
  strName: string
  strEmail: string
}

export interface IAppState {
  bIsLoading: boolean
  objUser: IUser | null
  strError: string | null
}

// Utility types
export type TLoadingState = 'idle' | 'loading' | 'success' | 'error'

export type TTheme = 'light' | 'dark'

export interface IUserPreferences {
  strTheme: TTheme
  strLanguage: string
  bNotifications: boolean
}
