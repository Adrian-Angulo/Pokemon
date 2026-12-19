export const EnvConfig = () => ({
    enviroment: process.env.NODE_ENV || 'dev',
    mongodb: process.env.MONGODB,
    defaulLimit: process.env.DEFAUL_LIMIT
})