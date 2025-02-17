// import mysql from 'mysql2/promise';

// const {
//   DB_HOST: host,
//   DB_USER: user,
//   DB_PW: password,
//   DB_SCHEMA: database,
// } = process.env;

// const config = {
//   host,
//   user,
//   password,
//   database,
// };

// export const query = async (sql: string, params: string[]) => {
//   const conn = await mysql.createConnection(config); // 커넥션 맺기
//   try {
//     const [results] = await conn.execute(sql, params);
//     return results;
//   } catch (error) {
//     console.error('Database query error:', error);
//     throw error;
//   } finally {
//     conn.destroy();
//   }
// };
