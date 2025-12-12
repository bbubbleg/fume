// Test file to verify our services work correctly
import { dashboardService } from './services/dashboard.service'
import { userService } from './services/user.service'

// Test dashboard service
console.log('Testing dashboard service...')
dashboardService
  .getStats()
  .then((stats) => {
    console.log('Dashboard stats:', stats)
  })
  .catch((err) => {
    console.error('Dashboard service error:', err)
  })

// Test user service
console.log('Testing user service...')
userService
  .getUserProfile()
  .then((profile) => {
    console.log('User profile:', profile)
  })
  .catch((err) => {
    console.error('User service error:', err)
  })

// Test notifications
userService
  .getNotifications()
  .then((notifications) => {
    console.log('Notifications:', notifications)
  })
  .catch((err) => {
    console.error('Notifications service error:', err)
  })
