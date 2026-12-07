import mysql, {
    createPool,
    type ExecuteValues,
    type Pool,
    type ResultSetHeader,
    type RowDataPacket,
} from 'mysql2/promise';

export const tipagemDB = mysql.TypedParameter;

export const dbPool: Pool = createPool({
    host: process.env?.MYSQL_HOST ?? 'localhost',
    user: process.env?.MYSQL_USER ?? 'root',
    password: process.env?.MYSQL_PASSW ?? '',
    database: process.env?.MYSQL_NAME ?? '',
    charset: 'utf8mb4',
});

export async function normalQuery<ResultType extends ResultSetHeader | RowDataPacket[]>(
    query: string,
    args: ExecuteValues = [],
): Promise<ResultType> {
    const [result] = await dbPool.execute<ResultType>(query, args);
    return result;
}

export async function transactionQuery<ResultType extends ResultSetHeader | RowDataPacket[]>(
    query: string,
    args: ExecuteValues = [],
): Promise<ResultType> | undefined {
    dbPool.beginTransaction();
    try {
        const [result] = await dbPool.execute<ResultType>(query, args);
        dbPool.commit();
        return result;
    } catch (e) {
        dbPool.rollback();
        throw e;
    }
}
