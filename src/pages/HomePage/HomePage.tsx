import { Button } from '@shared/components'
import { appStore } from '@stores'
import { observer } from 'mobx-react-lite'
import { type FormEvent, useState } from 'react'
import styles from './HomePage.module.css'

export const HomePage = observer(() => {
  const [strEmail, setEmail] = useState('')
  const [strPassword, setPassword] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await appStore.login(strEmail, strPassword)
  }

  const handleLogout = () => {
    appStore.logout()
    setEmail('')
    setPassword('')
  }

  if (appStore.bIsAuthenticated && appStore.objUser) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome to DermAI</h1>
        </div>

        <div className={styles.userInfo}>
          <div className={styles.welcome}>Welcome back!</div>
          <div className={styles.userDetails}>
            <p>Name: {appStore.objUser.strName}</p>
            <p>Email: {appStore.objUser.strEmail}</p>
          </div>
          <Button onClick={handleLogout} variant="secondary">
            Logout
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>DermAI Frontend</h1>
        <p className={styles.subtitle}>
          A modern React application with TypeScript, MobX, and Vite
        </p>
      </div>

      <div className={styles.loginSection}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              className={styles.input}
              value={strEmail}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              className={styles.input}
              value={strPassword}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {appStore.strError && (
            <div className={styles.error}>{appStore.strError}</div>
          )}

          <Button type="submit" isLoading={appStore.bIsLoading}>
            {appStore.bIsLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  )
})
