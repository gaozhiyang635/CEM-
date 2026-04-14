export type UserRole = 'admin' | 'business_analyst' | 'operator' | 'viewer'

export interface User {
  id: string
  name: string
  avatar?: string
  email: string
  role: UserRole
}
