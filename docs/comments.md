# Anonymous comments

The site uses Staticman to accept comments as repository data. The form asks only for the comment text; it does not collect a name, email address, or account. There is no application-level comment-count cap. Staticman receives the requester's network connection, and its hosting provider may retain request logs.

## Staticman server setup

Staticman needs to be self-hosted for this site because the public Staticman endpoint is unavailable. Follow the [Staticman setup guide](https://github.com/eduardoboucas/staticman#setting-up-the-server-on-your-own-infrastructure) to deploy an instance. Configure its GitHub token and RSA private key as secrets on the hosting provider; do not commit them to this repository. Grant the Staticman bot write access to this repository and connect it with the instance's `/v2/connect/GITHUB-USERNAME/y-ashaswini.github.io` endpoint.

The root `staticman.yml` limits accepted fields to comment text and enables moderation. Accepted submissions are proposed as pull requests; merging a comment PR publishes the comment on the next Pages deployment.

## Connect the site

In the repository's **Settings > Secrets and variables > Actions > Variables**, add:

- `STATICMAN_API_URL`: the public origin of the self-hosted Staticman instance, for example `https://staticman.example.com` (no trailing slash or API path).

The Pages build passes this value into Hugo. The form uses Staticman's v2 entry endpoint, which authenticates repository writes with the server's `GITHUB_TOKEN` while keeping the commenter anonymous. Until the endpoint is configured, the site displays a setup notice instead of a non-working form. The anonymous comment form and list appear on each blog post and on the `/strawberry/blog/` archive. Article comments are stored under `data/comments/<content-filename>/`; the archive uses `data/comments/blog/`.

Staticman moderation and hosting availability still apply; "no limits" here means the site does not impose a per-thread comment-count cap.
