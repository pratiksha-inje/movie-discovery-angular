# Movie Discovery

Angular movie search, detail views and favourites using a local OMDb proxy.

## Project structure

src/app contains the components and services. movies.cjs is a small Node service that supplies the API key on the server.

## Run locally

Use Node 20 or newer. Run npm ci, set OMDB_API_KEY in the terminal running npm run api, then use npm start in a separate terminal. The proxy listens on loopback port 4312.

## Verification and limitations

Search for a movie and open its detail view. The live search requires your own OMDb key. Never put the key in the Angular bundle.

Use environment variables for credentials. Keep database files, logs and local settings out of commits.
