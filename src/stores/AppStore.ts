import { type IUser } from '@shared/types'
import { makeAutoObservable } from 'mobx'

export class AppStore {
  public bIsLoading = false
  public objUser: IUser | null = null
  public strError: string | null = null

  constructor() {
    makeAutoObservable(this)
  }

  public setLoading(bLoading: boolean): void {
    this.bIsLoading = bLoading
  }

  public setUser(objUser: IUser | null): void {
    this.objUser = objUser
    this.strError = null
  }

  public setError(strError: string | null): void {
    this.strError = strError
  }

  public async login(strEmail: string, _strPassword: string): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock successful login
      const objMockUser: IUser = {
        strId: '1',
        strName: 'John Doe',
        strEmail,
      }

      this.setUser(objMockUser)
    } catch (error) {
      this.setError(error instanceof Error ? error.message : 'Login failed')
    } finally {
      this.setLoading(false)
    }
  }

  public logout(): void {
    this.setUser(null)
    this.setError(null)
  }

  public get bIsAuthenticated(): boolean {
    return this.objUser !== null
  }
}
