import { join } from "path";
import { DataSourceOptions, DataSource } from "typeorm";

export const dataSourceOptions: DataSourceOptions = {
  type: "postgres",
  url: "",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "postgres",
  database: "post_nest",

  logging: true,
  synchronize: false,
  entities: [join(__dirname, "/**/*.entity{.ts,.js}")],
  subscribers: [join(__dirname, "/**/*.subscriber{.ts,.js}")],
  migrations: [join(__dirname, "/new-migrations/*{.ts,.js}")],
  migrationsTableName: "n_migrations",
};

const AppDataSource = new DataSource(dataSourceOptions);

export default AppDataSource;
