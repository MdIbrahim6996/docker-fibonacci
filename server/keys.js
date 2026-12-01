const requiredEnv = (key) => {
    const value = process.env[key];

    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
};

export const keys = {
    redisHost: requiredEnv("REDIS_HOST"),
    redisPort: Number(requiredEnv("REDIS_PORT")),

    pgUser: requiredEnv("PGUSER"),
    pgHost: requiredEnv("PGHOST"),
    pgDatabase: requiredEnv("PGDATABASE"),
    pgPassword: requiredEnv("PGPASSWORD"),
    pgPort: Number(requiredEnv("PGPORT")),
};
