import fastify from "fastify";
import { ZodError,z } from "zod";
import { env } from "@/shared/env";

export const app = fastify({
  logger: env.NODE_ENV === 'production' ? false : true
})
app.register(import('@fastify/helmet'))
app.register(import('@fastify/cors'),{
  origin: true
})

// Plugin para parsing JSON
app.register(import('@fastify/sensible'))

app.setErrorHandler((error,request,reply) => {
  if(error instanceof ZodError){
    return reply.status(400).send(
      {
        message: 'Validation error',
        issues: z.treeifyError(error)
      }
    )
  }

  if(env.NODE_ENV !== 'production'){
    console.error(error)
  }else{
    console.error('Unexpected error',error)
  }
  return reply.status(500).send({
    message: 'Internal server error'
  })
})
app.get('/health', async () => {
  return { status: 'ok',timeStamp: new Date().toISOString(),environment: env.NODE_ENV }
})
