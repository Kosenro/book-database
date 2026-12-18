# BookDB

Gestion de bibliothèque : catalogue de livres, recherche, prêts et retours, codes-barres.
Next.js, TypeScript, Prisma, MariaDB.

## Lancer en local

```bash
cp .env.example .env      # puis choisir MYSQL_ROOT_PASSWORD, MYSQL_PASSWORD et DATABASE_URL
docker compose up -d
```

Les mots de passe ne vivent que dans `.env`, qui n'est pas suivi par git.
