import {app} from './app'
import { env } from '@/shared/env';

const start = async () => {
  try {
    await app.listen({
      port: env.PORT,
      host: '0.0.0.0'
    })
    console.log(`🚀 Server running on http://localhost:${env.PORT}`)
    console.log(`🌍 Environment: ${env.NODE_ENV}`)
    console.log(`🗄️ Database: ${env.DATABASE_URL.split('@')[1]?.split('/')[0] || 'Connected'}`)
  }catch(err){
    console.error(err)
    process.exit(1)
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT, shutting down gracefully...')
  await app.close()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...')
  await app.close()
  process.exit(0)
})

start()