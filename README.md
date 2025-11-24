Running Postgres in docker container 

```shell
docker compose --env-file .env up --build -d 
```
Commands

```shell
npm run migration:migrate // run migration

npm run migration:revert // revert migration

npm run seed:run // run seed (added user with id 1)

npm run install  

npm run dev // dev
```

### Documentation on using the API is located at the link "http://localhost:4000/doc"

