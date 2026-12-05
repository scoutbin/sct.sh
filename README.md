# sct.sh

Short install links for scoutbin tools.

```sh
curl -fsSL https://sct.sh/pin | sh
```

```powershell
irm https://sct.sh/pin | iex
```

`sct.sh/<tool>` answers with a `302` redirect to the tool's installer on `main`. PowerShell clients, recognised by `PowerShell/` in the User-Agent, get `install.ps1`. Every other client gets `install.sh`. The root redirects to the scoutbin GitHub organisation.

Tools: `digest`, `explore`, `pin`, `review`. Any other path returns `404`.

## Development

```sh
pnpm install
pnpm test     # type check and tests
pnpm dev      # local Worker on http://localhost:8787
```

## Deployment

Cloudflare Workers Builds deploys every push to `main`. It is connected to this repository through the Cloudflare GitHub app, so GitHub holds no Cloudflare credentials. Build settings:

- Build command: `pnpm test`
- Deploy command: `pnpm exec wrangler deploy`

The `sct.sh` zone must be on the same Cloudflare account. Wrangler attaches the Worker to it as a custom domain.

## License

Apache-2.0. See [LICENSE](LICENSE).
