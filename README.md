# github-to-notion

A TypeScript starter for scripts that use the [Notion SDK](https://github.com/makenotion/notion-sdk-js). Despite the repository name, **it does not connect GitHub to Notion**: the only code is the starter's example script, which retrieves a Notion database and prints the query result for its first data source. The layout follows the official [notion-sdk-typescript-starter](https://github.com/makenotion/notion-sdk-typescript-starter). The GitHub-to-Notion sync the name describes has not been written.

It is for developers who want a minimal, typechecked Node project to start a Notion API script from. Clone it and edit `src/index.ts`.

## Features

- TypeScript for type checking.
- [Prettier](https://prettier.io/) for code formatting.
- A minimal GitHub Actions workflow that typechecks the code.
- [Dotenv](https://www.npmjs.com/package/dotenv) for configuring your Notion API token.
- [Dependabot](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates)
  for keeping dependencies up to date.
- The Notion SDK (`@notionhq/client`).

## Getting started

1. Make sure you've [created a Notion integration](https://developers.notion.com/docs/getting-started) and have a secret Notion token.
2. Add your Notion token to a `.env` file at the root of this repository: `echo "NOTION_TOKEN=[your token here]" > .env`.
3. Run `npm install`.
4. Edit the `database_id` in `src/index.ts` from FIXME to be any database currently shared with your integration.
5. Run `npm start` to run the script.

Now you can head over to our [developer documentation](https://developers.notion.com/) for more information on using the Notion API!

## NPM Scripts

The `package.json` scripts:

| Script              | Action                                                                                                                                                                          |
| - | - |
| `npm start`         | Run `src/index.ts`.                                                                                                                                                               |
| `npm run typecheck` | Type check using the TypeScript compiler.                                                                                                                                       |
| `npm run format`    | Format using Prettier (also recommended: the [Prettier VS Code extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) if you're using VS code.) |
| `npm run build`     | Build JavaScript into the `dist/` directory. You normally shouldn't need this if you're using `npm start`.                                                                      |

## Repository map

- `src/index.ts`: the script. It reads `NOTION_TOKEN` from `.env` and queries a Notion database.
- `.github/workflows/ci.yml`: typechecks on pushes and pull requests to `main`.
- `.github/dependabot.yml`: dependency update configuration.
- `package.json`, `tsconfig.json`, `.prettierrc`: scripts and configuration.

## How to verify

`npm run typecheck` is the only automated check; it is what CI runs. There is no test suite, and `npm test` is the npm
placeholder.

## Status and limitations

The script is still the starter's example: `database_id` in `src/index.ts` is `FIXME`, so `npm start` fails until you set it to a database shared with your integration, and it prints the raw query response. Nothing here reads from GitHub. The package is `private` at version 1.0.0 and publishes nothing. `package.json` is still named `notion-sdk-project`.

## License

MIT. See [LICENSE](LICENSE).
