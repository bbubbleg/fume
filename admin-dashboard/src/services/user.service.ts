import { supabase } from './supabase'
import type { User } from '@supabase/supabase-js'

export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: string
  created_at: string
  last_sign_in?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  read: boolean
  created_at: string
  action_url?: string
}

export const userService = {
  async getCurrentUser(): Promise<User | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return user
  },

  async getUserProfile(): Promise<UserProfile | null> {
    try {
      // First try to get the current session
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession()

      if (sessionError || !session?.user) {
        // If no session, return mock admin data but check localStorage for updates
        const storedAvatarUrl = localStorage.getItem('user_avatar_url')
        const storedFullName = localStorage.getItem('user_full_name')

        return {
          id: 'admin-mock',
          email: 'admin@fumerecycle.com',
          full_name: storedFullName || 'Administrador FumeRecycle',
          avatar_url: storedAvatarUrl || undefined,
          role: 'Administrador',
          created_at: '2024-01-01T00:00:00.000Z',
          last_sign_in: new Date().toISOString(),
        }
      }

      const user = session.user
      // Check localStorage for recent updates that might not be in user metadata yet
      const storedAvatarUrl = localStorage.getItem('user_avatar_url')
      const storedFullName = localStorage.getItem('user_full_name')

      return {
        id: user.id,
        email: user.email || 'admin@fumerecycle.com',
        full_name:
          storedFullName ||
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          'Administrador FumeRecycle',
        avatar_url: storedAvatarUrl || user.user_metadata?.avatar_url,
        role: 'Administrador',
        created_at: user.created_at || '2024-01-01T00:00:00.000Z',
        last_sign_in: user.last_sign_in_at || new Date().toISOString(),
      }
    } catch (error) {
      console.error('Error getting user profile:', error)
      // Return mock data as fallback
      return {
        id: 'admin-mock',
        email: 'admin@fumerecycle.com',
        full_name: 'Administrador FumeRecycle',
        avatar_url: undefined,
        role: 'Administrador',
        created_at: '2024-01-01T00:00:00.000Z',
        last_sign_in: new Date().toISOString(),
      }
    }
  },

  async getNotifications(limit = 10): Promise<Notification[]> {
    try {
      // For now, we'll generate some mock notifications based on recent activity
      // In a real app, you'd have a notifications table

      // Get recent system events
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: recentRecyclings } = await (supabase as any)
        .from('recycle_logs')
        .select(
          `
          id,
          created_at,
          profiles!inner(full_name),
          stores!inner(name),
          rewards(name)
        `,
        )
        .order('created_at', { ascending: false })
        .limit(5)

      // Get all store reward inventory and filter client-side for low stock
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: allInventory } = await (supabase as any).from('store_reward_inventory').select(`
          store_id,
          quantity,
          min_quantity_alert,
          stores!inner(name),
          rewards!inner(name)
        `)

      // Filter for low stock items (where quantity < min_quantity_alert)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lowStock =
        allInventory
          ?.filter(
            (item: any) => item.quantity < item.min_quantity_alert && item.min_quantity_alert > 0,
          )
          .slice(0, 3) || []

      const notifications: Notification[] = []

      // Add recycling activity notifications
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recentRecyclings?.forEach((recycling: any, index: number) => {
        notifications.push({
          id: `recycling-${recycling.id}`,
          title: 'Nuevo reciclaje',
          message: `${recycling.profiles?.full_name} recicló un vape en ${recycling.stores?.name}${recycling.rewards?.name ? ` y ganó ${recycling.rewards.name}` : ''}`,
          type: recycling.rewards ? 'success' : 'info',
          read: index > 2, // Mark older as read
          created_at: recycling.created_at,
          action_url: '/reports/recycling',
        })
      })

      // Add low stock alerts
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      lowStock?.forEach((item: any) => {
        notifications.push({
          id: `low-stock-${item.store_id}-${Math.random()}`,
          title: 'Stock bajo',
          message: `${item.rewards?.name} tiene solo ${item.quantity} unidades en ${item.stores?.name}`,
          type: 'warning',
          read: false,
          created_at: new Date().toISOString(),
          action_url: '/rewards',
        })
      })

      // Sort by date and limit
      return notifications
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, limit)
    } catch (error) {
      console.error('Error getting notifications:', error)
      return []
    }
  },

  async markNotificationAsRead(notificationId: string): Promise<void> {
    // In a real app, this would update a notifications table
    console.log('Marking notification as read:', notificationId)
  },

  async signOut(): Promise<void> {
    await supabase.auth.signOut()
  },

  async updateProfile(updates: Partial<UserProfile>): Promise<void> {
    try {
      console.log('Updating profile with:', updates)

      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        console.log('No auth session found, profile update will be stored locally for demo')
        // Store in localStorage for demo purposes when no auth session
        if (updates.avatar_url) {
          localStorage.setItem('user_avatar_url', updates.avatar_url)
        }
        if (updates.full_name) {
          localStorage.setItem('user_full_name', updates.full_name)
        }
        return
      }

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: updates.full_name,
          avatar_url: updates.avatar_url,
        },
      })

      if (error) {
        console.error('Auth update error:', error)
        // Still store locally as fallback
        if (updates.avatar_url) {
          localStorage.setItem('user_avatar_url', updates.avatar_url)
        }
        if (updates.full_name) {
          localStorage.setItem('user_full_name', updates.full_name)
        }
        return
      }

      console.log('Profile updated successfully via Supabase Auth')
    } catch (error) {
      console.error('Error updating profile:', error)
      throw new Error('No se pudo actualizar el perfil')
    }
  },

  async uploadAvatar(file: File, userId: string): Promise<string> {
    try {
      // Create a unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}_${Date.now()}.${fileExt}`
      const filePath = `avatars/${fileName}`

      console.log('Uploading avatar to:', filePath)

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        })

      if (uploadError) {
        console.error('Upload error:', uploadError)
        throw uploadError
      }

      console.log('Upload successful:', uploadData)

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from('avatars').getPublicUrl(filePath)

      console.log('Public URL generated:', publicUrl)
      console.log('Full URL should be accessible at:', publicUrl)

      // Store immediately in localStorage for debugging
      localStorage.setItem('user_avatar_url', publicUrl)
      console.log('Stored avatar URL in localStorage:', publicUrl)

      return publicUrl
    } catch (error) {
      console.error('Error uploading avatar:', error)
      throw new Error('No se pudo subir la imagen. Por favor intenta más tarde.')
    }
  },
}
