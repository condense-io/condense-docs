# Condense Runtime docs

The source of the Condense Runtime documentation at [docs.condense.io](https://docs.condense.io).

## Report a problem or suggest a change

- Found a mistake or something missing? [Open an issue](https://github.com/condense-io/condense-docs/issues).
- Want to fix it yourself? Select the pencil icon on any page file in GitHub, make your change and open a pull request. For larger changes, follow the [contributing guide](CONTRIBUTING.md). We review every pull request before it goes live.

For help with your own Condense environment, [contact support](https://docs.condense.io/runtime/admin/support/get-help) instead. Never put passwords, keys or customer data in an issue.

## Preview the docs on your computer

You need [Node.js](https://nodejs.org) 20 or later.

```bash
npm install -g mint
git clone https://github.com/condense-io/condense-docs.git
cd condense-docs
mint dev
```

Open `http://localhost:3000`.

These steps are for previewing only. To send us your changes, work from a fork instead: the [contributing guide](CONTRIBUTING.md) has every command.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.mdx`, `changelog.mdx` | The home page and the changelog |
| `runtime/` | The product documentation |
| `legal/` | Terms and policies |
| `images/`, `videos/` | Screenshots and videos |
| `docs.json` | The menu, redirects and site settings |
| `style.css`, `*.js` | The design and small page behaviours |
