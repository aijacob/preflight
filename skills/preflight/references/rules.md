# preflight rules

401 rules across 16 areas. Generated from the rule registry; do not edit by hand.

## Secrets

### secrets/age-secret-key

**age encryption secret key in source** · default severity: critical · confidence: high · CWE-798

A age encryption secret key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Generate a new age identity and re-encrypt everything that used the old one.

### secrets/airtable-token

**Airtable personal access token in source** · default severity: high · confidence: high · CWE-798

A Airtable personal access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Airtable > Developer hub > Personal access tokens: delete.

### secrets/anthropic-key

**Anthropic API key in source** · default severity: critical · confidence: high · CWE-798

A Anthropic API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://console.anthropic.com/settings/keys (disable and delete).

### secrets/atlassian-token

**Atlassian API token in source** · default severity: high · confidence: high · CWE-798

A Atlassian API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. id.atlassian.com > Security > API tokens: revoke.

### secrets/aws-access-key-id

**AWS access key ID in source** · default severity: high · confidence: high · CWE-798

A AWS access key ID is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. AWS IAM console > Users > Security credentials: deactivate and delete the key, then check CloudTrail for use.

### secrets/aws-bedrock-key

**Amazon Bedrock API key in source** · default severity: critical · confidence: high · CWE-798

A Amazon Bedrock API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. AWS console > Bedrock > API keys: delete, then check usage.

### secrets/aws-secret-access-key

**AWS secret access key in source** · default severity: critical · confidence: high · CWE-798

A AWS secret access key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. AWS IAM console: deactivate the access key pair, create a new one, then review CloudTrail.

### secrets/azure-client-secret

**Azure app client secret in source** · default severity: critical · confidence: high · CWE-798

A Azure app client secret is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Azure portal > App registrations > Certificates & secrets: delete the secret.

### secrets/azure-storage-key

**Azure Storage connection string in source** · default severity: critical · confidence: high · CWE-798

A Azure Storage connection string is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Azure portal > Storage account > Access keys: rotate key1/key2.

### secrets/braintree-token

**Braintree/PayPal production access token in source** · default severity: critical · confidence: high · CWE-798

A Braintree/PayPal production access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. PayPal/Braintree control panel: revoke the access token.

### secrets/circleci-token

**CircleCI API token in source** · default severity: high · confidence: high · CWE-798

A CircleCI API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. CircleCI > User settings > Personal API tokens: delete.

### secrets/cloudflare-token

**Cloudflare API token in source** · default severity: critical · confidence: high · CWE-798

A Cloudflare API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Cloudflare dashboard > My profile > API tokens: roll or delete.

### secrets/cloudinary-url

**Cloudinary URL with API secret in source** · default severity: high · confidence: high · CWE-798

A Cloudinary URL with API secret is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Cloudinary console > Settings > API keys: generate a new pair and delete the old one.

### secrets/contentful-token

**Contentful management token in source** · default severity: high · confidence: high · CWE-798

A Contentful management token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Contentful > Settings > CMA tokens: revoke.

### secrets/crates-io-token

**crates.io API token in source** · default severity: critical · confidence: high · CWE-798

A crates.io API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. crates.io > Account settings > API tokens: revoke.

### secrets/database-url

**Database connection string with password in source** · default severity: critical · confidence: high · CWE-798

A Database connection string with password is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Change the database user password (and restrict network access) in your database provider, then update the env var.

### secrets/databricks-token

**Databricks access token in source** · default severity: critical · confidence: high · CWE-798

A Databricks access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Databricks > Settings > Developer > Access tokens: revoke.

### secrets/digitalocean-token

**DigitalOcean token in source** · default severity: critical · confidence: high · CWE-798

A DigitalOcean token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. DigitalOcean > API > Tokens: revoke.

### secrets/discord-bot-token

**Discord bot token in source** · default severity: high · confidence: medium · CWE-798

A Discord bot token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Discord developer portal > Bot > Reset token.

### secrets/discord-webhook

**Discord webhook URL in source** · default severity: high · confidence: high · CWE-798

A Discord webhook URL is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Discord channel settings > Integrations > Webhooks: delete and recreate.

### secrets/django-insecure-key

**Django development SECRET_KEY** · default severity: high · confidence: high · CWE-798

A `django-insecure-` SECRET_KEY is committed. Django signs sessions, password reset tokens and CSRF tokens with it.

**Fix:** Load SECRET_KEY from the environment in production (`os.environ["DJANGO_SECRET_KEY"]`) and generate a fresh one.

### secrets/docker-hub-token

**Docker Hub access token in source** · default severity: critical · confidence: high · CWE-798

A Docker Hub access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Docker Hub > Account settings > Personal access tokens: delete.

### secrets/doppler-token

**Doppler token in source** · default severity: critical · confidence: high · CWE-798

A Doppler token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Doppler dashboard: revoke the token.

### secrets/elevenlabs-key

**ElevenLabs API key in source** · default severity: high · confidence: high · CWE-798

A ElevenLabs API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. ElevenLabs profile > API keys: delete.

### secrets/fcm-server-key

**Firebase Cloud Messaging server key in source** · default severity: high · confidence: high · CWE-798

A Firebase Cloud Messaging server key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Firebase console > Project settings > Cloud Messaging: migrate to HTTP v1 and delete the legacy key.

### secrets/figma-token

**Figma access token in source** · default severity: high · confidence: high · CWE-798

A Figma access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Figma > Settings > Personal access tokens: revoke.

### secrets/fly-token

**Fly.io token in source** · default severity: critical · confidence: high · CWE-798

A Fly.io token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. fly.io > Account > Access tokens: revoke.

### secrets/generic-secret

**Hardcoded secret-like value** · default severity: high · confidence: medium · CWE-798

A variable named like a secret (password, token, api key, secret) is assigned a high-entropy literal.

**Fix:** Read it from an environment variable or a secret manager instead. If it was ever real, rotate it.

### secrets/github-token

**GitHub token in source** · default severity: critical · confidence: high · CWE-798

A GitHub token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://github.com/settings/tokens (revoke), or the GitHub App settings for app tokens.

### secrets/gitlab-token

**GitLab token in source** · default severity: critical · confidence: high · CWE-798

A GitLab token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. GitLab > Preferences > Access tokens: revoke.

### secrets/google-api-key

**Google API key in source** · default severity: medium · confidence: high · CWE-798

A Google API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://console.cloud.google.com/apis/credentials: restrict the key (HTTP referrers + API list) or regenerate it.

### secrets/google-oauth-secret

**Google OAuth client secret in source** · default severity: high · confidence: high · CWE-798

A Google OAuth client secret is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://console.cloud.google.com/apis/credentials: reset the client secret.

### secrets/grafana-token

**Grafana token in source** · default severity: high · confidence: high · CWE-798

A Grafana token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Grafana > Administration > Service accounts / Access policies: delete the token.

### secrets/groq-key

**Groq API key in source** · default severity: high · confidence: high · CWE-798

A Groq API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Groq console > API Keys: delete.

### secrets/hardcoded-fallback

**Secret env var with a hardcoded fallback** · default severity: high · confidence: high · CWE-1188

If the environment variable is missing in production, the app silently falls back to a secret that is public in your source code (a classic JWT/session forgery bug).

**Fix:** Remove the fallback and fail fast at startup when the variable is missing: `const s = process.env.X; if (!s) throw new Error("X is not set")`.

### secrets/heroku-key

**Heroku API key in source** · default severity: high · confidence: high · CWE-798

A Heroku API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Heroku > Account settings > API key: regenerate.

### secrets/hubspot-token

**HubSpot private app token in source** · default severity: high · confidence: high · CWE-798

A HubSpot private app token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. HubSpot > Settings > Integrations > Private apps: rotate.

### secrets/huggingface-token

**Hugging Face token in source** · default severity: high · confidence: high · CWE-798

A Hugging Face token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://huggingface.co/settings/tokens (invalidate).

### secrets/langsmith-key

**LangSmith API key in source** · default severity: high · confidence: high · CWE-798

A LangSmith API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. LangSmith > Settings > API keys: delete. Traces can hold customer messages.

### secrets/linear-key

**Linear API key in source** · default severity: high · confidence: high · CWE-798

A Linear API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Linear > Settings > API: revoke.

### secrets/mailchimp-key

**Mailchimp API key in source** · default severity: high · confidence: high · CWE-798

A Mailchimp API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Mailchimp > Account > Extras > API keys: revoke.

### secrets/mailgun-key

**Mailgun API key in source** · default severity: high · confidence: high · CWE-798

A Mailgun API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Mailgun > API security: delete the key.

### secrets/mapbox-secret

**Mapbox secret token in source** · default severity: high · confidence: high · CWE-798

A Mapbox secret token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Mapbox account > Tokens: delete the secret token.

### secrets/meta-access-token

**Meta (Facebook/Instagram/WhatsApp) access token in source** · default severity: high · confidence: high · CWE-798

A Meta (Facebook/Instagram/WhatsApp) access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Meta Business Settings > System users / Apps: invalidate the token (change the app secret to kill all tokens).

### secrets/neon-key

**Neon API key in source** · default severity: critical · confidence: high · CWE-798

A Neon API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Neon console > Account settings > API keys: revoke.

### secrets/netlify-token

**Netlify access token in source** · default severity: high · confidence: high · CWE-798

A Netlify access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Netlify > User settings > Applications > Personal access tokens: delete.

### secrets/newrelic-key

**New Relic user API key in source** · default severity: high · confidence: high · CWE-798

A New Relic user API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. New Relic > API keys: delete.

### secrets/notion-token

**Notion integration token in source** · default severity: high · confidence: high · CWE-798

A Notion integration token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Notion > Settings > Connections > Develop integrations: refresh the secret.

### secrets/npm-token

**npm access token in source** · default severity: critical · confidence: high · CWE-798

A npm access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. npmjs.com > Access Tokens: delete. Check recent publishes of your packages.

### secrets/onepassword-token

**1Password service account token in source** · default severity: critical · confidence: high · CWE-798

A 1Password service account token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. 1Password > Developer tools > Service accounts: rotate the token, then every item it could read.

### secrets/openai-key

**OpenAI API key in source** · default severity: critical · confidence: high · CWE-798

A OpenAI API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://platform.openai.com/api-keys (revoke), then set a usage limit.

### secrets/openrouter-key

**OpenRouter API key in source** · default severity: critical · confidence: high · CWE-798

A OpenRouter API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. OpenRouter dashboard > Keys: delete the key.

### secrets/perplexity-key

**Perplexity API key in source** · default severity: high · confidence: high · CWE-798

A Perplexity API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Perplexity settings > API: revoke.

### secrets/pinecone-key

**Pinecone API key in source** · default severity: high · confidence: high · CWE-798

A Pinecone API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Pinecone console > API keys: delete.

### secrets/planetscale-token

**PlanetScale credential in source** · default severity: critical · confidence: high · CWE-798

A PlanetScale credential is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. PlanetScale > Settings > Passwords / Service tokens: delete.

### secrets/postman-key

**Postman API key in source** · default severity: high · confidence: high · CWE-798

A Postman API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Postman > Settings > API keys: revoke.

### secrets/private-key

**Private key in source** · default severity: critical · confidence: high · CWE-798

A Private key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Generate a new key pair, deploy it, then revoke the old one everywhere it was trusted (servers, cloud IAM, app stores).

### secrets/pulumi-token

**Pulumi access token in source** · default severity: critical · confidence: high · CWE-798

A Pulumi access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. app.pulumi.com > Personal access tokens: delete.

### secrets/pypi-token

**PyPI API token in source** · default severity: critical · confidence: high · CWE-798

A PyPI API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. pypi.org > Account settings > API tokens: remove.

### secrets/replicate-token

**Replicate API token in source** · default severity: high · confidence: high · CWE-798

A Replicate API token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Replicate account > API tokens: delete.

### secrets/resend-key

**Resend API key in source** · default severity: high · confidence: high · CWE-798

A Resend API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Resend dashboard > API Keys: delete the key.

### secrets/rubygems-key

**RubyGems API key in source** · default severity: critical · confidence: high · CWE-798

A RubyGems API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. rubygems.org > Settings > API keys: delete, then check the versions you published.

### secrets/sendgrid-key

**SendGrid API key in source** · default severity: critical · confidence: high · CWE-798

A SendGrid API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. SendGrid > Settings > API Keys: delete the key.

### secrets/sentry-token

**Sentry auth token in source** · default severity: high · confidence: high · CWE-798

A Sentry auth token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Sentry > Settings > Auth Tokens: revoke.

### secrets/shopify-token

**Shopify access token in source** · default severity: critical · confidence: high · CWE-798

A Shopify access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Shopify admin > Apps > Develop apps: rotate the app credentials.

### secrets/slack-token

**Slack token in source** · default severity: high · confidence: high · CWE-798

A Slack token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://api.slack.com/apps > your app > OAuth & Permissions: rotate or revoke tokens.

### secrets/slack-webhook

**Slack incoming webhook URL in source** · default severity: high · confidence: high · CWE-798

A Slack incoming webhook URL is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Slack app settings > Incoming Webhooks: remove and recreate the webhook.

### secrets/square-token

**Square access token in source** · default severity: critical · confidence: high · CWE-798

A Square access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Square developer dashboard > Credentials: replace the access token.

### secrets/stripe-live-secret

**Live Stripe (or Clerk) secret key in source** · default severity: critical · confidence: high · CWE-798

A Live Stripe (or Clerk) secret key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://dashboard.stripe.com/apikeys (roll the key). Clerk keys: Clerk dashboard > API keys.

### secrets/stripe-test-secret

**Stripe test-mode secret key in source** · default severity: low · confidence: high · CWE-798

A Stripe test-mode secret key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. https://dashboard.stripe.com/test/apikeys (roll the key).

### secrets/supabase-access-token

**Supabase personal access token in source** · default severity: critical · confidence: high · CWE-798

A Supabase personal access token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Supabase dashboard > Account > Access Tokens: revoke.

### secrets/supabase-secret-key

**Supabase secret key in source** · default severity: critical · confidence: high · CWE-798

A Supabase secret key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Supabase dashboard > Project Settings > API Keys: create a new secret key, deploy it, delete the old one.

### secrets/supabase-service-role

**Supabase service_role key (bypasses all RLS) in source** · default severity: critical · confidence: high · CWE-798

A Supabase service_role key (bypasses all RLS) is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Supabase dashboard > Project Settings > API: rotate the JWT secret / move to the new sb_secret_ keys, then redeploy. Every service_role key derived from the old secret stops working.

### secrets/tailscale-key

**Tailscale key in source** · default severity: critical · confidence: high · CWE-798

A Tailscale key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Tailscale admin console > Settings > Keys: revoke.

### secrets/telegram-bot-token

**Telegram bot token in source** · default severity: high · confidence: high · CWE-798

A Telegram bot token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Message @BotFather: /revoke for the bot.

### secrets/terraform-cloud-token

**Terraform Cloud token in source** · default severity: critical · confidence: high · CWE-798

A Terraform Cloud token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. app.terraform.io > User settings > Tokens: delete.

### secrets/twilio-api-key

**Twilio API key in source** · default severity: high · confidence: high · CWE-798

A Twilio API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Twilio console > Account > API keys: delete the key.

### secrets/vault-token

**HashiCorp Vault token in source** · default severity: critical · confidence: high · CWE-798

A HashiCorp Vault token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. vault token revoke <token>

### secrets/vercel-blob-token

**Vercel Blob read-write token in source** · default severity: high · confidence: high · CWE-798

A Vercel Blob read-write token is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Vercel dashboard > Storage > Blob store > Settings: rotate the token.

### secrets/webhook-signing-secret

**Webhook signing secret (Stripe/Svix/Clerk) in source** · default severity: high · confidence: high · CWE-798

A Webhook signing secret (Stripe/Svix/Clerk) is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. Roll the signing secret on the webhook endpoint in your provider dashboard.

### secrets/xai-key

**xAI API key in source** · default severity: high · confidence: high · CWE-798

A xAI API key is written into the code. Anyone who can read this repository, a build artifact or a shipped bundle can use it.

**Fix:** Move it to an environment variable that is never committed (e.g. .env.local, gitignored), read it on the server only, then ROTATE it: removing it from the code does not un-leak it. xAI console > API keys: delete.

## Client exposure

### exposure/admin-client-in-browser

**Admin credentials used in client-side code** · default severity: critical · confidence: high · CWE-522

Code that runs in the browser creates a privileged client (Supabase service_role, firebase-admin, Stripe secret key). In a client bundle that means the credential ships to users; in any case it is the wrong place for it.

**Fix:** Create privileged clients only in server-only modules (add `import "server-only"` at the top) and expose narrow API routes or server actions that check the caller first.

### exposure/client-imports-server-module

**Client component imports a server-only module** · default severity: high · confidence: medium · CWE-200

A browser component imports a module that holds privileged credentials. Bundlers will try to include it in the client bundle.

**Fix:** Add `import "server-only"` to the privileged module so the build fails if it is ever imported from the client, and call it through a route handler or server action instead.

### exposure/env-file-committed

**Env file committed to git** · default severity: critical · confidence: high · CWE-538

A real .env file is tracked by git, so every value in it is in your repository history and visible to anyone with access (everyone, if the repo is public).

**Fix:** Run `git rm --cached <file>`, add `.env*` (with `!.env.example`) to .gitignore, commit, and rotate every secret the file contained. History still has it: rotation is the real fix.

### exposure/env-file-unignored

**Env file is not gitignored** · default severity: high · confidence: high · CWE-538

This env file is not committed yet, but nothing stops `git add .` from committing it.

**Fix:** Add `.env*` and `!.env.example` to .gitignore. Run `npx github:aijacob/preflight --fix` to do it automatically.

### exposure/env-inlined-into-bundle

**Entire process.env inlined into the client bundle** · default severity: critical · confidence: high · CWE-200

The bundler config injects the whole environment into browser code, so every server secret (database URL, API keys) ships to every visitor.

**Fix:** Only expose specific, non-secret values (e.g. `define: { __APP_VERSION__: JSON.stringify(v) }`) or use the framework public prefix for safe variables.

### exposure/gitignore-missing-env

**.gitignore does not cover .env files** · default severity: medium · confidence: high · CWE-538

Nothing in .gitignore excludes .env files, so the first secret anyone puts in one is one `git add .` away from being published.

**Fix:** Add these lines to .gitignore:
.env
.env.*
!.env.example
Or run `preflight --fix`.

### exposure/public-env-secret

**Secret in a browser-exposed env variable** · default severity: critical · confidence: high · CWE-200

Variables with a public prefix (NEXT_PUBLIC_, VITE_, REACT_APP_, EXPO_PUBLIC_, PUBLIC_...) are inlined into the JavaScript bundle at build time. Every visitor can read them in DevTools.

**Fix:** Rename the variable without the public prefix, use it only in server code (API route, server action, edge function), and call that from the client. Then rotate the key: it has already shipped in every build.

### exposure/public-sensitive-file

**Sensitive file inside a publicly served folder** · default severity: critical · confidence: high · CWE-538

Everything in public/, static/ and similar folders is downloadable by anyone at your domain. Env files, database dumps, backups and keys there are public the moment you deploy.

**Fix:** Delete it from the served folder (keep secrets and backups outside the repo entirely), rotate anything it contained, and redeploy.

## Database access

### database/auth-users-exposed

**View shows the login table to the public** · default severity: high · confidence: high · CWE-200

A view in the public schema that reads `auth.users` is served by the API with the rights of its owner: names, email addresses and phone numbers of all your users.

**Fix:** Keep what the app may show in a `profiles` table with its own policies, and drop the view or give it `security_invoker = on`.

### database/definer-rpc-writes

**SECURITY DEFINER RPC writes data without checking the caller** · default severity: high · confidence: medium · CWE-284

This function bypasses RLS, modifies data, is callable through the Supabase API as an RPC, and never looks at auth.uid().

**Fix:** Check the caller inside the function (`if auth.uid() is null then raise exception ...`) or make it `security invoker`, and `revoke execute on function ... from anon, public`.

### database/firebase-any-authenticated

**Firebase rules only check that a user is signed in** · default severity: high · confidence: high · CWE-639

`if request.auth != null` lets any account (and sign-up is usually open) access every document the rule matches, including other users' data.

**Fix:** Compare the signed-in user to the document owner: `request.auth.uid == userId` or `== resource.data.ownerId`.

### database/firebase-open-rules

**Firebase rules allow open access** · default severity: critical · confidence: high · CWE-284

These Security Rules let anyone on the internet read or write the data with nothing but your public Firebase config.

**Fix:** Require auth and ownership: `allow read, write: if request.auth != null && request.auth.uid == userId;` under `match /users/{userId}`. Test with the Firebase emulator.

### database/firebase-test-mode

**Firebase rules still in test mode** · default severity: critical · confidence: high · CWE-284

Test-mode rules (`request.time < timestamp.date(...)`) allow anyone to read and write everything until the date passes, then break your app.

**Fix:** Replace them with per-collection rules that check `request.auth.uid`.

### database/foreign-key-no-index

**Foreign key without an index** · default severity: low · confidence: medium · CWE-1067

PostgreSQL does not index these by itself. Every join, every list per owner, every delete of a parent row and every RLS policy on this column reads the whole table.

**Fix:** Add an index: `@@index([userId])` in Prisma, `CREATE INDEX CONCURRENTLY ON orders (user_id)` in SQL.

### database/function-runs-any-sql

**Database function that runs whatever SQL it is given** · default severity: critical · confidence: high · CWE-89

Functions in the public schema can be called from the browser with your public key. This one executes the text it receives, so anyone can read, change and delete everything, past every policy.

**Fix:** Delete the function. AI tools add one (often called `exec_sql`) to run migrations: use `supabase db push` for that. If you need it, move it to a private schema and `REVOKE EXECUTE ... FROM public, anon, authenticated`.

### database/migration-breaks-running-app

**Migration breaks the version that is still running** · default severity: medium · confidence: medium

During a deploy the old code runs for a while against the new schema. It still asks for the old name, so visitors get errors, and going back to the old version no longer works.

**Fix:** Do it in steps: add the new column or table, write to both, copy the old rows, switch the reading, and remove the old one in a later release. A view with the old name also works for tables.

### database/migration-concurrent-in-transaction

**Concurrent index inside a transaction** · default severity: medium · confidence: high

PostgreSQL refuses `CONCURRENTLY` in a transaction, so this migration always fails.

**Fix:** Take it out of BEGIN and COMMIT, and put it alone in its own file, because most tools wrap a file with several statements in one transaction.

### database/migration-fails-on-existing-rows

**Migration fails as soon as the table has rows** · default severity: medium · confidence: high

A new required column without a default has no value for the rows that are already there. It passes on an empty database and stops the deploy in production.

**Fix:** Add a DEFAULT, or add the column without NOT NULL, fill it, and then set NOT NULL.

### database/migration-locks-table

**Migration locks a table while it works** · default severity: low · confidence: high · CWE-667

PostgreSQL blocks writes (or everything) on the table until the whole of it has been read or rewritten. On a big table the app stands still for minutes.

**Fix:** Indexes: `CREATE INDEX CONCURRENTLY`, alone in its file. Foreign keys and checks: add them `NOT VALID`, then `VALIDATE CONSTRAINT` in the next migration. Set `lock_timeout` so a blocked migration gives up instead of blocking everyone.

### database/migration-loses-data

**Migration deletes data for good** · default severity: medium · confidence: high

There is no undo: going back to the previous version of the code does not bring the data back.

**Fix:** Take a backup first and check that it restores. For a column, ship the code that no longer uses it, wait a few days, and drop it in a later migration. Give every DELETE and UPDATE a WHERE.

### database/policy-allows-anyone

**RLS policy lets anyone write** · default severity: critical · confidence: high · CWE-284

This policy allows INSERT/UPDATE/DELETE without checking who the user is (`true`, or no reference to auth.uid()). RLS is on, but it protects nothing.

**Fix:** Scope the policy to the owner, e.g. `using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)`, and restrict it `to authenticated`.

### database/policy-any-authenticated

**RLS policy lets any signed-in user modify every row** · default severity: high · confidence: high · CWE-639

The policy only checks that someone is logged in (`auth.role() = 'authenticated'` / `auth.uid() is not null`). Sign-up is usually open, so any stranger can create an account and change other users' data.

**Fix:** Compare the row owner to the caller: `using ((select auth.uid()) = user_id)`.

### database/policy-public-read

**RLS policy makes rows public** · default severity: low · confidence: high · CWE-200

This SELECT policy returns rows to anyone without checking the user. Fine for public content (blog posts, products), a data leak for anything personal.

**Fix:** If the table holds personal data, scope reads to the owner: `using ((select auth.uid()) = user_id)`.

### database/policy-slow-per-row

**Policy asks who the user is for every row** · default severity: low · confidence: high · CWE-1067

Written as `auth.uid()`, the function runs once per row. Counting 200,000 rows took 177 ms that way and 11 ms with the fix, on the same PostgreSQL 16.

**Fix:** Wrap it: `(select auth.uid()) = user_id`. PostgreSQL then asks once per query. The meaning stays the same.

### database/policy-user-metadata

**RLS policy trusts user_metadata** · default severity: high · confidence: high · CWE-639

`user_metadata` (raw_user_meta_data) can be edited by the user themselves via `supabase.auth.updateUser()`. A policy that grants access based on it (e.g. a role) can be bypassed by anyone.

**Fix:** Store roles in `app_metadata` (only the service role can write it) or in a separate table protected by RLS.

### database/public-bucket

**Public storage bucket** · default severity: medium · confidence: medium · CWE-200

Files in a public bucket are readable by anyone with the URL. Fine for marketing assets, a leak for user uploads (IDs, invoices, private photos).

**Fix:** Keep user uploads in a private bucket and serve them with `createSignedUrl()` after checking access.

### database/rls-disabled

**Supabase table without Row Level Security** · default severity: critical · confidence: high · CWE-284

Tables in the public schema are served by the Supabase REST API. Without RLS, anyone holding your public anon key (it is in your frontend) can read, edit and delete every row.

**Fix:** Add `alter table public.<name> enable row level security;` in a new migration, then write policies that compare rows to `(select auth.uid())`. A table with RLS and no policies is closed to the client, which is a safe default.

### database/security-definer-function

**SECURITY DEFINER function without a fixed search_path** · default severity: medium · confidence: high · CWE-426

A SECURITY DEFINER function runs with its owner's privileges. Without `set search_path`, callers can shadow the objects it uses. Functions in the public schema are also callable through the API (RPC).

**Fix:** Add `set search_path = ''` and fully qualify every object (`public.table`). Revoke EXECUTE from anon/public if clients should not call it.

### database/security-definer-view

**View bypasses Row Level Security** · default severity: high · confidence: high · CWE-284

Postgres views run with the privileges of their owner by default, so a view in the public schema exposes the underlying rows through the API regardless of RLS.

**Fix:** Create it `with (security_invoker = true)` (Postgres 15+), or move it to a schema that is not exposed to the API.

## Auth & access control

### auth/admin-no-role-check

**Admin area checks login but not role** · default severity: medium · confidence: low · CWE-285

The admin area requires a signed-in user, but nothing visible checks that the user is an admin. Any user who signs up can open it.

**Fix:** Check a role that users cannot set themselves (Supabase app_metadata, Clerk publicMetadata, a roles table) in the admin layout/middleware and in admin APIs.

### auth/admin-unprotected

**Admin area without server-side protection** · default severity: high · confidence: medium · CWE-285

Admin pages are rendered without any server-side auth check in the page, its layouts or middleware.

**Fix:** Check the session AND an admin role in the admin layout (server component) or middleware, and again in every admin API route/server action.

### auth/client-ip-first-forwarded

**Client IP taken from the first X-Forwarded-For entry** · default severity: medium · confidence: medium · CWE-348

The client writes the leftmost X-Forwarded-For value. Rate limits, lockouts and audit logs keyed on it can be dodged or poisoned by sending the header yourself.

**Fix:** Trust only the entries your own proxies add: walk the list from the right and take the first address that is not one of your proxies, or use the platform's verified header (Cloudflare `CF-Connecting-IP`, Express `trust proxy` set to your hop count).

### auth/client-only-guard

**Protected page guarded only in the browser** · default severity: medium · confidence: low · CWE-602

The page redirects unauthenticated users with client-side code. The guard is cosmetic: the data APIs it calls must enforce auth on their own.

**Fix:** Protect the route on the server (middleware, server layout) and make sure every API it calls checks the session.

### auth/client-supplied-identity

**User identity or role taken from the request body** · default severity: high · confidence: medium · CWE-639

The handler trusts a user id, owner id or role that the client sends. Anyone can change that value and act as another user, or make themselves an admin.

**Fix:** Derive identity from the verified session on the server (`session.user.id`), never from the request. Ignore role/isAdmin fields from clients entirely.

### auth/csrf-exempt

**CSRF protection disabled on a view** · default severity: medium · confidence: high · CWE-352

`@csrf_exempt` lets other websites submit this form on behalf of a logged-in user.

**Fix:** Remove it, or authenticate the endpoint with a token header instead of cookies.

### auth/csrf-missing

**Cookie sessions without CSRF protection** · default severity: medium · confidence: low · CWE-352

The app authenticates with session cookies and accepts state-changing requests, but has no CSRF token check and no SameSite=Lax/Strict session cookie. Another website can submit forms as your logged-in users.

**Fix:** Add CSRF tokens to every state-changing form and reject requests without a valid one with 403 (csrf-csrf / csrf-sync for Express, Flask-WTF `CSRFProtect`, Django `CsrfViewMiddleware`), and set the session cookie to `sameSite: "lax"`.

### auth/dangerous-account-linking

**Dangerous email account linking enabled** · default severity: medium · confidence: high · CWE-287

`allowDangerousEmailAccountLinking` links OAuth accounts by email. If any provider does not verify emails, an attacker can take over accounts.

**Fix:** Only enable it for providers that guarantee verified emails, or link accounts after the user signs in.

### auth/hardcoded-signing-secret

**Token/session signing secret hardcoded** · default severity: high · confidence: high · CWE-798

The secret that signs JWTs or session cookies is a literal in the code, so anyone with the source can mint valid sessions for any user.

**Fix:** Load it from an env var with at least 32 random bytes (`openssl rand -base64 32`) and fail at startup if it is missing.

### auth/idor-suspect

**Record fetched by id without an ownership check** · default severity: medium · confidence: low · CWE-639

The handler loads or changes a record by an id from the URL or body, but never compares it to the current user. Changing the id in the request may expose other users' data (IDOR).

**Fix:** Add the owner to the query: `where: { id, userId: session.user.id }` / `.eq("id", id).eq("user_id", user.id)`, or rely on RLS with the user-scoped Supabase client.

### auth/insecure-cookie

**Session cookie readable or sent insecurely** · default severity: high · confidence: high · CWE-1004

An auth/session cookie is set without HttpOnly (readable by any injected script) or without Secure (sent over plain HTTP).

**Fix:** Set auth cookies with `{ httpOnly: true, secure: true, sameSite: "lax", path: "/" }`.

### auth/insecure-random

**Math.random() used for a security token** · default severity: medium · confidence: high · CWE-338

Math.random() is predictable. Tokens, OTPs, invite codes and reset links built from it can be guessed.

**Fix:** Use `crypto.randomUUID()` or `crypto.getRandomValues()` / `crypto.randomBytes(32).toString("hex")`.

### auth/jwt-alg-none

**JWT "none" algorithm accepted** · default severity: critical · confidence: high · CWE-347

Allowing `none` means unsigned tokens are accepted: full authentication bypass.

**Fix:** Pin the expected algorithm: `{ algorithms: ["HS256"] }` (or RS256/ES256).

### auth/jwt-decode-unverified

**JWT decoded without verifying the signature** · default severity: high · confidence: medium · CWE-347

`decode` only base64-decodes the token. Anyone can forge a token with any user id or role and it will be accepted.

**Fix:** Use `jwt.verify(token, secret, { algorithms: ["HS256"] })` or jose `jwtVerify()` with your key.

### auth/jwt-no-expiry

**JWT signed without an expiry** · default severity: medium · confidence: medium · CWE-613

A token with no `exp` claim is valid forever. If one leaks (a log, a browser extension, a shared screenshot), it keeps working until you rotate the signing secret, which logs out every user.

**Fix:** Set an expiry when signing: `jwt.sign(payload, secret, { expiresIn: "15m" })`, jose `.setExpirationTime("15m")`, PyJWT `{"exp": now + timedelta(minutes=15)}`. Use a refresh token (stored server-side, revocable) for long sessions.

### auth/mass-assignment

**Request body written straight to the database** · default severity: high · confidence: medium · CWE-915

Passing the whole request body to create/update lets a caller set fields you never meant to expose, such as role, isAdmin, credits, ownerId or price.

**Fix:** Validate with a schema that whitelists fields (zod `z.object({...})` strips unknown keys) and build the data object explicitly.

### auth/no-login-lockout

**Login without lockout or throttling** · default severity: medium · confidence: medium · CWE-307

Passwords are checked here, but nothing counts failed attempts. Attackers can try thousands of passwords per account.

**Fix:** Count failed logins per account and per IP. After 5 failures, lock the account for 15 minutes (or add an increasing delay / CAPTCHA) and return HTTP 429. Libraries: @upstash/ratelimit, rate-limiter-flexible, express-rate-limit, django-axes, Flask-Limiter.

### auth/no-rate-limit-auth

**Login/signup/reset endpoint without rate limiting** · default severity: medium · confidence: medium · CWE-307

Without rate limiting or lockout, attackers can brute-force passwords, enumerate users or spam reset emails.

**Fix:** Rate limit by IP and by account (e.g. @upstash/ratelimit) and return HTTP 429 when exceeded. Lock the account for 15 minutes after 5 failed logins, and add a bot check on signup.

### auth/plaintext-password

**Password stored or compared in plain text** · default severity: high · confidence: medium · CWE-256

Passwords are saved or compared without hashing. One database leak exposes every user's password (and their other accounts, since people reuse them).

**Fix:** Hash with bcrypt/argon2 (`await bcrypt.hash(pw, 12)`, `bcrypt.compare`) or, better, use a managed auth provider.

### auth/public-endpoint

**Public endpoint with no auth or rate limit** · default severity: medium · confidence: low · CWE-306

This POST/PUT/PATCH/DELETE handler is reachable by anyone and has neither an auth check nor rate limiting. If it sends email, calls a paid API or writes data, it can be abused at scale.

**Fix:** If it is meant to be public (contact form, waitlist), add rate limiting (e.g. @upstash/ratelimit by IP), input validation (zod) and a bot check (Turnstile). Otherwise require auth.

### auth/public-form-no-bot-check

**Public forms with no bot check** · default severity: low · confidence: low · CWE-799

Sign-up, contact and waitlist endpoints are open to anyone, and nothing in the project checks for bots (no CAPTCHA, Turnstile, hCaptcha, BotID or similar). Scripts can create fake accounts, flood your inbox and spend your email credits.

**Fix:** Add a bot check to public forms (Cloudflare Turnstile, hCaptcha, reCAPTCHA, Vercel BotID, Arcjet) and verify the token on the server before doing any work. Keep rate limiting by IP as well.

### auth/python-route-unprotected

**Python endpoint writes data without an auth dependency** · default severity: medium · confidence: low · CWE-306

This FastAPI/Flask/Django view handles a write but no auth dependency or decorator is visible.

**Fix:** Add `Depends(get_current_user)` / `@login_required` / `permission_classes = [IsAuthenticated]` and scope writes to the user.

### auth/reply-to-identity

**Sender identity taken from the Reply-To header** · default severity: medium · confidence: medium · CWE-290

SPF, DKIM and DMARC authenticate the sending domain, not Reply-To. A message from the attacker's own domain with `Reply-To: victim@company.com` passes every check and is filed as the victim, and can join their existing thread.

**Fix:** Identify the sender by the authenticated From address. If a contact form relays mail with Reply-To, record the relay address, label the message as unverified and never let it join an existing conversation.

### auth/reset-token-long-lived

**Password reset link valid for a long time** · default severity: low · confidence: medium · CWE-640

Reset links that stay valid for hours or days widen the window for anyone who gets hold of the email.

**Fix:** Expire reset links after 15 to 60 minutes.

### auth/reset-token-no-expiry

**Password reset link never expires** · default severity: high · confidence: medium · CWE-640

Reset tokens are created or accepted without an expiry. A link found in an old email, a log or a browser history resets the password weeks later.

**Fix:** Store an expiry with the token (15 minutes is a good default) and reject the token when `expiresAt < now`. Store a hash of the token, not the token itself.

### auth/reset-token-reusable

**Password reset token can be used again** · default severity: medium · confidence: low · CWE-640

The password is changed but the reset token is not cleared, so the same link works again until it expires.

**Fix:** Delete the token (or set `usedAt`) in the same update that changes the password, and reject tokens that were already used.

### auth/route-outlier

**Route skips the auth check its sibling routes make** · default severity: high · confidence: medium · CWE-862

The other handlers in this group check who is calling; this one does not. When every sibling is protected, the odd one out is almost always a forgotten check, and attackers look for exactly that.

**Fix:** Add the same check its siblings use (the same wrapper, guard, middleware or `getUser()` call) and scope its queries to the caller. If it is public on purpose, add `// preflight-ignore auth/route-outlier -- <why it is public>`.

### auth/route-role-outlier

**Admin route checks login but not the role its siblings check** · default severity: high · confidence: medium · CWE-285

The other handlers in this admin group check the caller's role or permission; this one only checks that someone is signed in. Any user who signs up can call it.

**Fix:** Add the same role or permission check its siblings use (`requireAdmin()`, `@Roles(...)`, `adminProcedure`, `is_superuser`) on the server, inside this handler or its wrapper.

### auth/server-action-unprotected

**Server Action writes data without an auth check** · default severity: high · confidence: medium · CWE-306

Every exported Server Action is a public HTTP endpoint. Hiding the button in the UI does not stop anyone from calling the action directly.

**Fix:** Check the user inside the action itself (not only in the page/layout): `const user = await getUser(); if (!user) throw new Error("Unauthorized")`, then scope writes to user.id.

### auth/session-not-regenerated

**Session id kept when the user logs in** · default severity: medium · confidence: medium · CWE-384

The handler marks the existing session as logged in instead of starting a new one. An attacker who planted a session id in the victim's browser (session fixation) is then logged in as the victim.

**Fix:** Regenerate the session on login before storing the user: `req.session.regenerate(() => { req.session.userId = user.id; ... })` (express-session), `session_regenerate_id(true)` (PHP), or log in through Passport `req.login()` (0.6+ regenerates for you).

### auth/supabase-getsession-server

**supabase.auth.getSession() trusted on the server** · default severity: medium · confidence: high · CWE-287

On the server getSession() reads the session from the cookie without revalidating it, so a tampered cookie can pass. Supabase documents that server code must use getUser() (or getClaims()).

**Fix:** Replace server-side `getSession()` with `const { data: { user } } = await supabase.auth.getUser()` (or `getClaims()`).

### auth/token-in-localstorage

**Auth token stored in localStorage** · default severity: medium · confidence: high · CWE-922

Any XSS bug (or a compromised npm package) can read localStorage and steal the token, with no way to mark it HttpOnly.

**Fix:** Keep session tokens in HttpOnly cookies set by the server.

### auth/token-redeemed-two-steps

**One-time token looked up and deleted in separate steps** · default severity: medium · confidence: low · CWE-367

The token is read, then deleted without checking that the delete removed a row. Two requests racing with the same magic link or invite both pass the lookup and both get a session.

**Fix:** Redeem by deleting (or updating `used_at`) with the token in the WHERE clause and check the affected row count, or use `DELETE ... RETURNING`; continue only when exactly one row changed.

### auth/unprotected-mutation

**Endpoint changes data without checking who is calling** · default severity: high · confidence: medium · CWE-306

This handler writes to the database but has no authentication check, and no middleware protects its path. Anyone who finds the URL (it is in your client bundle) can call it directly with curl.

**Fix:** Get the user at the top of the handler (`const user = await getUser()` / `auth()` / `supabase.auth.getUser()`), return 401 when missing, and scope every query to that user.

### auth/weak-password-hash

**Password hashed with a fast hash** · default severity: high · confidence: high · CWE-916

MD5/SHA-1/SHA-256 are designed to be fast, so leaked hashes are cracked in minutes on a GPU.

**Fix:** Use argon2id (the current OWASP recommendation), or bcrypt with cost 12+ / scrypt. These are one-way, salted and slow on purpose. Re-hash on next login to migrate existing users.

### auth/weak-password-policy

**Sign-up accepts weak passwords** · default severity: medium · confidence: medium · CWE-521

Accounts are created without a minimum password length, so users can sign up with "123" and attackers can guess them in seconds.

**Fix:** Require at least 8 characters (12+ is better) on the server, e.g. `z.string().min(12).max(128)`, and reject the most common passwords (zxcvbn or a breached-password check). Django: keep `AUTH_PASSWORD_VALIDATORS`; Supabase: raise `minimum_password_length`.

### auth/weak-secret-env

**Weak auth secret** · default severity: high · confidence: high · CWE-521

The secret used to sign sessions/JWTs is short or a well-known value, so it can be brute-forced or guessed.

**Fix:** Generate a new one with `openssl rand -base64 32` and set it in your hosting provider env settings. Rotating it logs everyone out once.

## Payments & webhooks

### payments/client-controlled-price

**Price or amount taken from the client** · default severity: high · confidence: high · CWE-602

The checkout amount comes from the request. A user can edit it in DevTools and pay 1 cent for anything.

**Fix:** Send only a product/price ID from the client and look the price up on the server (your DB or a Stripe Price ID).

### payments/client-fulfillment

**Order fulfilled from the success page** · default severity: high · confidence: low · CWE-602

Access is granted when the user lands on the success URL. That URL can be visited without paying, and real payments that never reach the page are lost.

**Fix:** Fulfil orders in the verified webhook (`checkout.session.completed`). On the success page only display status, after retrieving the session server-side.

### payments/pages-webhook-bodyparser

**Pages Router webhook without bodyParser disabled** · default severity: medium · confidence: high · CWE-345

Next.js parses the body before your handler runs, so the raw bytes needed for signature verification are gone.

**Fix:** Add `export const config = { api: { bodyParser: false } }` and read the raw stream (e.g. `buffer(req)` from micro).

### payments/stripe-webhook-unverified

**Stripe webhook without signature verification** · default severity: critical · confidence: high · CWE-345

The webhook trusts whatever JSON is POSTed to it. Anyone can send a fake `checkout.session.completed` and get your product for free, or mark invoices paid.

**Fix:** Read the raw body (`await req.text()`), then `stripe.webhooks.constructEvent(raw, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)` and reject on error.

### payments/webhook-parsed-body

**Webhook signature checked against re-serialized JSON** · default severity: high · confidence: high · CWE-345

Signatures are computed over the exact raw bytes. Verifying `JSON.stringify(body)` fails for real events, which usually ends with someone disabling verification.

**Fix:** Pass the raw body: `const raw = await req.text()` (App Router) or `bodyParser: false` + raw buffer (Pages Router / Express `express.raw()`).

### payments/webhook-unverified

**Webhook endpoint without signature verification** · default severity: high · confidence: medium · CWE-345

This webhook acts on the incoming payload without verifying it came from the provider (Clerk/Svix, GitHub, Shopify, Lemon Squeezy, Razorpay, PayPal...). Anyone can forge events.

**Fix:** Verify the provider signature over the raw request body with your webhook secret (e.g. `new Webhook(secret).verify(raw, headers)` for Svix/Clerk, HMAC + timingSafeEqual for others).

## AI cost & abuse

### ai/browser-api-key

**AI provider called directly from the browser** · default severity: critical · confidence: high · CWE-522

The AI SDK runs in client code (`dangerouslyAllowBrowser` or a client component), so your API key is in the bundle. Anyone can copy it and spend your credits.

**Fix:** Call the model from a server route or server action that checks the user and rate limits, and keep the key server-side only.

### ai/llm-output-to-sink

**Model output used as code, HTML or a query** · default severity: high · confidence: medium · CWE-94

Text the model writes is passed to eval, a shell, raw HTML or a SQL string. Model output follows whatever instructions reach the model, including ones hidden in user messages, web pages or documents it reads, so this turns a prompt injection into code execution, stored XSS or SQL injection.

**Fix:** Treat model output as untrusted user input. Never eval or execute it. Render it as text or sanitized Markdown (`DOMPurify.sanitize`), pass it to queries only as bound parameters, and validate structured output with a schema before acting on it.

### ai/llm-shell-access

**AI feature can reach shell commands** · default severity: high · confidence: low · CWE-78

This file calls an LLM and also runs shell commands. If model output (or a tool call it makes) reaches exec/spawn, a prompt injection becomes remote code execution.

**Fix:** Never pass model output to a shell. If tools must run commands, use a strict allowlist of fixed commands and arguments, in a sandbox.

### ai/mcp-tool-shell

**MCP tool builds a shell command from its arguments** · default severity: high · confidence: medium · CWE-78

An MCP tool's arguments are chosen by the model, and the model follows instructions hidden in anything it reads (issues, web pages, files). A tool that puts its arguments into a shell command lets that text run commands on the machine hosting the server.

**Fix:** Do not use a shell. Call `execFile`/`spawn` with a fixed program and an argument array (`shell: false`), allowlist the commands and arguments the tool may run, and validate every argument with a schema.

### ai/model-from-client

**Model name chosen by the client** · default severity: medium · confidence: high · CWE-639

The client picks which model to run, so a user can switch your cheap model for the most expensive one.

**Fix:** Map an allowed option (e.g. "fast" | "smart") to model ids on the server.

### ai/no-output-cap

**AI call without an output token cap** · default severity: low · confidence: medium · CWE-770

Without max tokens, one request can generate a very long (and expensive) response.

**Fix:** Set `max_tokens` / `maxOutputTokens` to what the feature actually needs.

### ai/no-rate-limit

**AI endpoint without rate limiting** · default severity: high · confidence: high · CWE-770

Each request to this endpoint costs you money. Without per-user/IP rate limiting (and here, without auth), a script can run up a four-figure bill overnight: denial of wallet.

**Fix:** Require auth, then rate limit per user (e.g. `@upstash/ratelimit` sliding window) and cap usage per day or per plan. Also set a hard monthly budget in the provider dashboard.

### ai/prompt-injection-system

**User input placed in the system prompt** · default severity: medium · confidence: medium · CWE-1427

Text from the request is interpolated into the system/developer prompt, which is where the model looks for its rules. Users can override your instructions, leak the prompt, or abuse tools.

**Fix:** Keep the system prompt static. Pass user text only as a `user` message, delimit it, and never give the model tools or data the current user could not access directly.

### ai/tool-edits-identity

**AI tool lets the chat user change their email or phone** · default severity: medium · confidence: low · CWE-639

The model can save contact details the person in the chat typed. If that overwrites an existing email or phone, a customer can point their record at someone else's address, capture that person's future mail and feed it to lookups such as order status.

**Fix:** Let the tool fill only empty fields, or save what the user typed as an unverified note an agent confirms. Changes to how a person is reached should need a verified channel or a staff member.

## Injection

### injection/code-eval

**Dynamic code evaluation** · default severity: medium · confidence: high · CWE-95

`eval` / `new Function` / `vm` execute strings as code. With any user influence this is remote code execution.

**Fix:** Remove it. Parse data with JSON.parse, use a lookup table instead of generated code, or a real sandbox for untrusted code.

### injection/command

**Shell command built from variables** · default severity: high · confidence: high · CWE-78

A shell command is assembled from variables. If any part comes from a user (file name, URL, branch), they can run arbitrary commands on your server.

**Fix:** Use `execFile`/`spawn` with an argument array and no shell (`spawn("convert", [input, output])`), and validate inputs against an allowlist.

### injection/deserialization

**Unsafe deserialization** · default severity: high · confidence: high · CWE-502

pickle / yaml.load / PHP unserialize / node-serialize can execute code while parsing. On untrusted input that is remote code execution.

**Fix:** Use JSON, or `yaml.safe_load`. Never unpickle data from users or the network.

### injection/like-wildcards

**Search pattern built without escaping % and _** · default severity: low · confidence: medium · CWE-155

The search text goes into a LIKE pattern as is. A search for `%` or `_` matches every row, which turns a narrow lookup into a full listing and a slow full-table scan.

**Fix:** Escape `\`, `%` and `_` in the input and add `ESCAPE '\'` to the query, e.g. `q.replace(/[\\%_]/g, "\\$&")`.

### injection/nosql

**NoSQL query built from raw request data** · default severity: high · confidence: medium · CWE-943

Request objects go straight into a MongoDB query, so a caller can send operators like `{"$ne": null}` to bypass login checks or dump collections.

**Fix:** Validate types with a schema (zod) and cast to strings (`String(req.body.email)`), or use express-mongo-sanitize. Never use `$where`.

### injection/open-redirect

**Redirect target taken from the request** · default severity: medium · confidence: high · CWE-601

Redirecting to a URL from the query string lets attackers craft links on your domain that bounce victims to phishing sites (and can leak OAuth codes).

**Fix:** Only allow relative paths: check `next.startsWith("/") && !next.startsWith("//")`, or use an allowlist.

### injection/path-traversal

**File path built from user input** · default severity: high · confidence: high · CWE-22

A file path includes request data. `../../.env` style input can read or overwrite files outside the intended folder.

**Fix:** Map ids to known files, or `path.basename()` the input, resolve it, and check the result `startsWith(allowedDir + path.sep)`.

### injection/prototype-pollution

**Deep merge of request data** · default severity: medium · confidence: medium · CWE-1321

Deep-merging request JSON into objects can set `__proto__` properties that affect every object in the process (prototype pollution), sometimes leading to auth bypass or RCE.

**Fix:** Validate the body with a schema first, or merge into `Object.create(null)` and reject `__proto__`/`constructor` keys.

### injection/regex-dos

**RegExp built from user input** · default severity: medium · confidence: high · CWE-1333

A user-controlled pattern can be crafted to take seconds or minutes to evaluate, freezing your server (ReDoS), or simply match more than intended.

**Fix:** Escape the input (`s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")`) or avoid building regexes from input.

### injection/regex-html-sanitizer

**HTML cleaned with regular expressions** · default severity: medium · confidence: medium · CWE-79

Regex sanitizers miss split tags (`<scr<script></script>ipt>`), entity-encoded schemes (`jav&#x61;script:`), slash-separated attributes (`<img/src=x/onerror=...>`) and SVG or MathML content, so stored HTML can still run script wherever it is rendered.

**Fix:** Use a parser-based allowlist: DOMPurify or sanitize-html (JS), bleach or nh3 (Python), HTML Purifier (PHP), bluemonday or a golang.org/x/net/html tokenizer (Go). Allow known tags and attributes, and only http(s), mailto and tel links.

### injection/sql

**SQL built from strings** · default severity: high · confidence: high · CWE-89

Values are concatenated or interpolated into a SQL string. A crafted input can read or delete your whole database (SQL injection).

**Fix:** Use parameters: `db.query("select * from t where id = $1", [id])`, Prisma `$queryRaw` tagged templates, or the `sql` tag of your driver. Never `$queryRawUnsafe` with user input.

### injection/ssrf

**Server fetches a URL supplied by the user (SSRF)** · default severity: high · confidence: high · CWE-918

The server requests a URL that comes from the request. Attackers can make it call internal services or cloud metadata endpoints (169.254.169.254) and steal credentials.

**Fix:** Allowlist hosts, resolve and block private/link-local IP ranges, disable redirects, and never return raw responses to the caller.

### injection/xss

**Unsanitized HTML rendered** · default severity: medium · confidence: medium · CWE-79

HTML from a variable is injected into the page without sanitizing. If that content ever includes user input (comments, profiles, AI output, markdown), scripts run in your users' sessions.

**Fix:** Render as text, or sanitize first: `DOMPurify.sanitize(html)` (isomorphic-dompurify on the server).

## Web hardening

### web/allowed-hosts-any

**ALLOWED_HOSTS accepts any host** · default severity: medium · confidence: high · CWE-644

Accepting any Host header enables host-header injection in password-reset links and cache poisoning.

**Fix:** List your real domains in ALLOWED_HOSTS.

### web/cors-any-origin

**CORS open to every origin** · default severity: low · confidence: medium · CWE-942

Every website can call this API from a visitor's browser. Fine for truly public, read-only data; risky for anything else.

**Fix:** Restrict `origin` to your own domains unless the API is meant to be public.

### web/cors-credentials-any-origin

**CORS allows any origin with credentials** · default severity: high · confidence: high · CWE-942

Any website can make authenticated requests to your API with your users' cookies and read the responses.

**Fix:** Set an explicit allowlist of origins (`origin: ["https://yourapp.com"]`) when `credentials: true`. Never reflect the request Origin blindly.

### web/debug-error-handler

**Development error handler in production code** · default severity: medium · confidence: high · CWE-209

The `errorhandler` middleware (and similar dev error pages) send full stack traces and source snippets to whoever triggers an error.

**Fix:** Only mount it in development: `if (process.env.NODE_ENV === "development") app.use(errorhandler())`. In production return a generic message and log the details server-side.

### web/debug-mode

**Debug mode enabled** · default severity: high · confidence: high · CWE-489

Debug mode shows stack traces, settings and sometimes an interactive console (the Werkzeug debugger is remote code execution) to anyone who triggers an error.

**Fix:** Drive it from the environment (`DEBUG = os.environ.get("DEBUG") == "1"`) and keep it off in production.

### web/graphql-introspection

**GraphQL introspection forced on** · default severity: low · confidence: high · CWE-200

Introspection hands anyone a full map of your API, including fields you did not mean to expose.

**Fix:** Disable it in production: `introspection: process.env.NODE_ENV !== "production"`.

### web/https-not-enforced

**HTTPS not enforced** · default severity: medium · confidence: high · CWE-319

The app is configured to accept plain HTTP or to tell browsers not to insist on HTTPS. Logins, cookies and API keys can then travel unencrypted and be read or changed on public Wi-Fi.

**Fix:** Redirect every HTTP request to HTTPS and send `Strict-Transport-Security: max-age=63072000; includeSubDomains` (Django: `SECURE_SSL_REDIRECT = True`, `SECURE_HSTS_SECONDS = 63072000`; Rails: `config.force_ssl = true`; helmet: keep `hsts` on).

### web/image-proxy-wildcard

**Image optimizer accepts any remote host** · default severity: medium · confidence: high · CWE-918

`remotePatterns` with `hostname: "**"` turns your image optimizer into a free, open image proxy: bandwidth and compute on your bill, and a path to SSRF and image-parser bugs.

**Fix:** List the exact hosts you load images from.

### web/insecure-http

**Request over plain HTTP** · default severity: low · confidence: high · CWE-319

Calls to http:// URLs travel unencrypted and can be read or modified in transit.

**Fix:** Use https:// for every non-local endpoint.

### web/message-from-url

**Page shows a message taken from its own URL** · default severity: low · confidence: medium · CWE-451

An error or notice is read from the query string and shown on the page. Anyone can send a link to your real sign-in page that says "Your account is locked, call +1-555-0100", which makes phishing far more convincing. Forwarding an identity provider's `error_description` does the same.

**Fix:** Pass a short code (`?error=expired`) and map it to fixed text in the app, or keep the message in a short-lived cookie only your server sets.

### web/missing-security-headers

**Security headers missing** · default severity: low · confidence: medium · CWE-1021

Without a CSP, any XSS bug can load and run arbitrary scripts. Without X-Frame-Options / frame-ancestors, your pages can be framed for clickjacking. Without Strict-Transport-Security, browsers will still try plain HTTP first.

**Fix:** Add headers in next.config `headers()`, middleware, vercel.json / netlify.toml, or helmet(): `Content-Security-Policy` (with `frame-ancestors 'self'`), `Strict-Transport-Security: max-age=63072000; includeSubDomains`, `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

### web/no-input-validation

**Request data saved without server-side validation** · default severity: medium · confidence: low · CWE-20

The handler takes data from the request and writes it to the database without checking types, ranges or lengths on the server. Browser-side checks do not count: anyone can send a quantity of -3, a 10 MB name or an object where a string belongs.

**Fix:** Parse the body with a schema before using it, e.g. zod: `const input = z.object({ quantity: z.number().int().min(1).max(10), name: z.string().trim().min(1).max(100) }).parse(await req.json())`. Reject anything that fails with a 400. Python: pydantic or a Django form/serializer `is_valid()`; PHP: `$request->validate([...])` or `filter_var`.

### web/public-source-maps

**Source maps published in production** · default severity: medium · confidence: high · CWE-540

Production source maps let anyone download your original source code, including comments, internal endpoints and logic you assumed was private.

**Fix:** Turn them off (`productionBrowserSourceMaps: false`, `build.sourcemap: false` or `"hidden"`), or upload them privately to your error tracker instead of serving them.

### web/server-actions-any-origin

**Server Actions accept requests from any origin** · default severity: high · confidence: high · CWE-352

Allowing `*` disables the Origin check that protects Server Actions from cross-site request forgery.

**Fix:** List only your own domains in `experimental.serverActions.allowedOrigins`.

### web/stack-trace-leak

**Stack traces returned to clients** · default severity: medium · confidence: high · CWE-209

Returning `error.stack` reveals file paths, library versions and internals that help attackers.

**Fix:** Log the full error server-side and return a generic message with a request id.

### web/svg-exact-type-check

**Inline display decided by comparing the content type as an exact string** · default severity: medium · confidence: medium · CWE-79

Uploads are shown inline unless their type is exactly `image/svg+xml`. A client-supplied type such as `image/svg+xml; charset=utf-8` or `IMAGE/SVG+XML` fails the comparison, so the SVG (which can carry script) is served inline from your origin.

**Fix:** Parse the type first (`mime.ParseMediaType`, `content-type` package, `cgi.parse_header`), lowercase it, and allow inline display only for an explicit list of safe types (png, jpeg, gif, webp, pdf, audio, video). Serve everything else as `application/octet-stream` with `Content-Disposition: attachment`.

### web/svg-images-allowed

**SVG allowed through the image optimizer** · default severity: medium · confidence: high · CWE-79

`dangerouslyAllowSVG` serves SVGs (which can contain scripts) from your origin.

**Fix:** Remove it, or also set `contentDispositionType: "attachment"` and a strict `contentSecurityPolicy` for images.

### web/tls-verification-disabled

**TLS certificate verification disabled** · default severity: high · confidence: high · CWE-295

Turning off certificate checks lets anyone on the network path impersonate the server you are talking to and read or modify the traffic, including credentials.

**Fix:** Remove it. For managed Postgres, pass the provider CA certificate (`ssl: { ca: fs.readFileSync("ca.pem") }`) instead of `rejectUnauthorized: false`.

### web/token-in-request-url

**Bot token placed in request URLs** · default severity: low · confidence: medium · CWE-532

Telegram puts the bot token in the URL path. Network errors in most HTTP clients (Go's url.Error, Python requests exceptions, Node fetch failures) print the full URL, so the token ends up in logs, job errors and error messages shown to staff. Whoever has it controls the bot.

**Fix:** Strip the URL from errors before logging or storing them (unwrap Go's `*url.Error`, log only the cause), and never show raw transport errors in the UI.

### web/unbounded-page-size

**Page size taken from the request with no maximum** · default severity: medium · confidence: medium · CWE-770

The number of rows to return comes straight from the request. One request with `limit=1000000` loads the whole table: slow queries for everyone, a large bill, and an easy way to scrape all data in one call.

**Fix:** Clamp it on the server: `const limit = Math.min(Number(q.limit) || 20, 100)`, zod `z.coerce.number().int().min(1).max(100)`, FastAPI `limit: int = Query(20, le=100)`.

### web/upload-no-type-check

**File upload accepts any file type** · default severity: medium · confidence: medium · CWE-434

Uploads are saved without checking the file type. Attackers upload HTML or SVG that runs scripts on your domain, or, on PHP servers, a file like invoice.php that the server executes.

**Fix:** Allow only the types you need (e.g. image/jpeg and image/png), check the real content (magic bytes, e.g. the `file-type` package), cap the size (5 MB is plenty for images), generate your own file name, and store uploads outside the web root or on object storage.

### web/upload-without-limits

**File upload without size limits** · default severity: medium · confidence: high · CWE-400

Uploads with no size or type limits let anyone fill your disk or storage bill, or upload HTML/SVG that runs scripts on your domain.

**Fix:** Cap the size (e.g. `limits: { fileSize: 5 * 1024 * 1024 }` for 5 MB) and allow only the types you need with a `fileFilter` (e.g. image/jpeg and image/png), or the equivalent in your upload library.

## Supply chain

### deps/deprecated-package

**Deprecated dependency** · default severity: medium · confidence: high · CWE-1104

The installed version is marked deprecated by its maintainers, usually because it is unmaintained, insecure or replaced. It will not get security fixes.

**Fix:** Upgrade to a supported version or switch to the replacement the deprecation notice names, then run your tests.

### deps/fresh-release

**Locked version published in the last three days** · default severity: medium · confidence: medium · CWE-1357

Hijacked releases are usually found and removed within hours or a few days. A version this new has not been through that time yet. Most of the npm and PyPI attacks of 2026 only reached projects that updated at once.

**Fix:** Go back to the previous version for a few days, unless this one fixes a security problem. Let your tools wait for you: `min-release-age` (npm), `minimumReleaseAge` (pnpm), `exclude-newer` (uv), `cooldown` (Dependabot).

### deps/git-dependency

**Dependency installed from a git URL** · default severity: low · confidence: high · CWE-1357

Git dependencies bypass registry security checks and can change under you if not pinned to a commit.

**Fix:** Use a published version, or pin the git dependency to a full commit SHA.

### deps/known-vulnerability

**Dependency with a known vulnerability** · default severity: high · confidence: high · CWE-1395

A package in your lockfile has a published security advisory.

**Fix:** Run `npm audit fix` (or update the package / its parent), then re-run preflight.

### deps/no-lockfile

**No lockfile committed** · default severity: medium · confidence: high · CWE-1357

Without a lockfile every install can resolve different (possibly compromised) versions, and audits cannot see what you actually run.

**Fix:** Commit package-lock.json / pnpm-lock.yaml / yarn.lock / bun.lock and use `npm ci` in CI.

### deps/nonexistent-package

**Dependency does not exist on the registry** · default severity: critical · confidence: high · CWE-1357

This package name is not on the public registry. If it was suggested by an AI, anyone can register it tomorrow with malware inside, and your next install will run it.

**Fix:** Remove it or replace it with the real package. If it is a private package, scope it (`@yourorg/name`) and configure the registry in .npmrc.

### deps/outdated-major

**Dependency several major versions behind** · default severity: low · confidence: medium · CWE-1104

Old major versions stop receiving security patches. The further behind you are, the harder the emergency upgrade when an advisory lands.

**Fix:** Plan the upgrade now: read the changelog for each major version, upgrade one major at a time, and run your tests. `npm outdated` lists every package.

### deps/possible-typosquat

**Dependency name one typo away from a popular package** · default severity: medium · confidence: medium · CWE-1357

Malicious packages are published under near-identical names to popular ones (typosquatting), and AI assistants sometimes invent plausible package names that attackers then register (slopsquatting).

**Fix:** Confirm the exact package name on npmjs.com (author, downloads, repository) and replace it with the real one if it is a typo.

### deps/unpinned-version

**Dependency allows any version** · default severity: medium · confidence: high · CWE-1357

`*`, `latest` or an empty range installs whatever is published next, including a compromised release.

**Fix:** Pin a caret range (`^1.2.3`) and commit your lockfile.

### deps/unused-dependency

**Dependency is never used** · default severity: low · confidence: medium · CWE-1104

This package is installed for production but nothing in the code imports it. Every unused package is attack surface (install scripts, future compromised releases) with no benefit.

**Fix:** Remove it: `npm uninstall <name>` (or pnpm/yarn/bun remove). If only a build tool or CLI uses it, move it to devDependencies.

### deps/very-new-package

**Dependency published very recently** · default severity: medium · confidence: medium · CWE-1357

Brand-new packages have no track record. Most malicious packages are caught within days of publishing.

**Fix:** Check the author, repository and source before trusting it, or wait for it to mature.

### deps/vulnerable-next

**Next.js version with known security vulnerabilities** · default severity: critical · confidence: high · CWE-1395

The installed Next.js version is affected by published security advisories.

**Fix:** Upgrade to the latest patch of a supported line: 16.x (Active LTS) or 15.5.x (Maintenance LTS). Next.js ships scheduled monthly security releases, so keep upgrading.

### deps/vulnerable-react-server-dom

**Vulnerable React Server Components package** · default severity: critical · confidence: high · CWE-1395

react-server-dom-* versions in this range are affected by CVE-2025-55182 (React2Shell, unauthenticated RCE) and/or the follow-up DoS and source-exposure CVEs.

**Fix:** Upgrade react-server-dom-webpack/parcel/turbopack to 19.0.3, 19.1.4, 19.2.3 or later (and check for newer advisories with `preflight --deps`).

### deps/vulnerable-sharp

**sharp version vulnerable through Next.js Image Optimization** · default severity: high · confidence: high · CWE-1395

CVE-2026-96889: a memory-safety bug in the image library used by Next.js Image Optimization can lead to remote code execution with SVG input on glibc Linux.

**Fix:** Upgrade Next.js to a patched release (which pulls sharp >= 0.35.5) or pin `sharp` to 0.35.5 or later.

## CI/CD

### ci/agent-no-guardrails

**AI agent runs without limits on text strangers write** · default severity: high · confidence: high · CWE-1427

The agent reads issues, comments or pull requests from outside and may run any command. Instructions hidden in that text can make it print secrets or push code.

**Fix:** Drop the bypass flag, allow only the exact tools needed, give the job a read-only token, and keep other secrets out of it.

### ci/agent-open-to-all

**Anyone on GitHub can give instructions to this workflow's AI agent** · default severity: critical · confidence: high · CWE-862

The action normally answers only people with write access. `*` removes that limit, so a stranger's comment steers an agent that holds the job's token and secrets.

**Fix:** Remove the wildcard and list the users who may trigger it.

### ci/agent-output-executed

**AI agent's answer pasted into a script** · default severity: high · confidence: high · CWE-94

The answer can be steered by whatever the agent read, and here it becomes shell or JavaScript code.

**Fix:** Pass it through `env:` and treat it as data. Check it against an allowlist before acting on it.

### ci/agent-untrusted-prompt

**Text from strangers goes straight into an AI agent's prompt** · default severity: medium · confidence: medium · CWE-1427

A title, comment or branch name becomes part of the instructions, so its author can add their own.

**Fix:** Have the agent fetch the text itself as data, tell it that content is untrusted, and give the job a read-only token without other secrets.

### ci/all-secrets-exposed

**Every repository secret handed to one step** · default severity: high · confidence: high · CWE-522

`toJSON(secrets)` or a computed secret name puts all secrets into the runner's memory, so one bad dependency or action takes everything. Stealer worms add exactly this line to the repositories they infect.

**Fix:** Name each secret a step needs: `env: { NPM_TOKEN: ${{ secrets.NPM_TOKEN }} }`.

### ci/always-true-condition

**Condition that is always true** · default severity: medium · confidence: high · CWE-571

Text outside `${{ }}` in an `if:` turns the result into a non-empty string, which counts as true. The guard never stops anything.

**Fix:** Write the whole condition without `${{ }}`: `if: github.actor == 'me' && inputs.deploy`.

### ci/bypassable-contains

**Allowlist check that matches part of a name** · default severity: low · confidence: high · CWE-183

`contains('main develop', github.ref_name)` looks for a piece of text, so a branch called `mai` passes too.

**Fix:** Check a real list: `contains(fromJSON('["main", "develop"]'), github.ref_name)`.

### ci/cache-in-release

**Release job restores a shared build cache** · default severity: medium · confidence: medium · CWE-349

Any workflow that runs on the default branch's cache scope can plant an entry. A release job that restores it ships the attacker's files with your signature. This is how the TanStack packages were poisoned in May 2026.

**Fix:** Turn caching off in jobs that publish (`cache: false`, `no-cache: true`, remove actions/cache). Release builds are rare enough to start clean.

### ci/container-password

**Registry password written in a workflow** · default severity: high · confidence: high · CWE-798

Everyone who can read the repository can read the password.

**Fix:** Rotate it and use `password: ${{ secrets.REGISTRY_PASSWORD }}`.

### ci/credentials-in-artifact

**Repository token can end up in an uploaded artifact** · default severity: high · confidence: high · CWE-522

actions/checkout before v6 stores the job token in .git/config, and this job uploads the whole folder. Anyone who can download the artifact gets the token while the workflow is still running.

**Fix:** Add `persist-credentials: false` to the checkout step and upload only the build output folder.

### ci/dependabot-no-cooldown

**Dependency updates arrive the moment they are published** · default severity: low · confidence: high · CWE-1357

Most hijacked releases of 2026 were pulled within hours. Waiting a few days before updating skips nearly all of them. Security updates are not delayed.

**Fix:** Add `cooldown: { default-days: 7 }` to each entry in dependabot.yml.

### ci/dependabot-runs-code

**Dependabot allowed to run code from dependencies** · default severity: high · confidence: high · CWE-829

With `insecure-external-code-execution: allow`, a new version's build script runs inside the update job, next to your private registry credentials, before anyone reviews it.

**Fix:** Remove the line or set it to `deny`.

### ci/deploy-without-tests

**Deploys without running the tests** · default severity: low · confidence: medium

The project has tests, but the workflow puts new code online without running them.

**Fix:** Add a test job and let the deploy job wait for it with `needs: test`.

### ci/env-file-injection

**Privileged workflow writes untrusted data to GITHUB_ENV or GITHUB_PATH** · default severity: high · confidence: high · CWE-78

A newline in the value adds another variable such as LD_PRELOAD or NODE_OPTIONS, which runs code in every later step.

**Fix:** Write to GITHUB_OUTPUT instead, or check the value against a strict pattern (for example digits only) before writing it.

### ci/hijacked-action

**Action whose tags were hijacked before, still used by tag** · default severity: high · confidence: high · CWE-506

Attackers moved this action's version tags to credential-stealing code. A tag can be moved again; a commit cannot.

**Fix:** Pin the full commit SHA of a release you have checked. If the workflow ran during the incident, rotate every secret it could reach.

### ci/insecure-commands

**Unsafe workflow commands switched back on** · default severity: high · confidence: high · CWE-78

With ACTIONS_ALLOW_UNSECURE_COMMANDS, any line a step prints can set environment variables for later steps, so untrusted text in a log becomes code.

**Fix:** Remove the variable and write to $GITHUB_ENV or $GITHUB_OUTPUT.

### ci/long-lived-publish-token

**Package published with a long-lived token** · default severity: low · confidence: high · CWE-522

A stored publish token works from anywhere until someone revokes it. Stolen ones were behind the cline, Trivy and LiteLLM releases of 2026.

**Fix:** Use trusted publishing (OIDC) on npm, PyPI, crates.io or RubyGems: add `permissions: id-token: write`, register the workflow with the registry, then delete the token.

### ci/no-permissions

**Workflow strangers can start does not limit its token** · default severity: medium · confidence: medium · CWE-276

Without a `permissions:` block the token gets the repository default, which is write access to everything on older repositories.

**Fix:** Add `permissions: contents: read` at the top and only what each job needs below it.

### ci/pwn-request

**pull_request_target checks out untrusted PR code** · default severity: critical · confidence: high · CWE-829

Workflows on `pull_request_target` run with repository secrets and write access. Checking out the PR head and running it lets any fork author steal your secrets or push to your repo.

**Fix:** Use `pull_request` for builds/tests. If you need `pull_request_target`, never check out or execute the PR head ref.

### ci/script-injection

**Untrusted input interpolated into a workflow script** · default severity: high · confidence: high · CWE-94

`${{ github.event.* }}` values like issue titles, PR bodies and branch names are attacker-controlled. Inlined into `run:`, they execute as shell code with your workflow's secrets.

**Fix:** Pass them through an environment variable: `env: TITLE: ${{ github.event.issue.title }}` then use `"$TITLE"` in the script.

### ci/secret-in-logs

**Secret echoed in a workflow step** · default severity: high · confidence: high · CWE-532

Printing a secret (even partly, or transformed) can bypass GitHub's log masking and leak it in public logs.

**Fix:** Never echo secrets. Pass them as env vars to the commands that need them.

### ci/secrets-inherit

**All secrets passed to a workflow in another repository** · default severity: medium · confidence: high · CWE-522

`secrets: inherit` gives the called workflow every secret of this repository, including ones added later.

**Fix:** List the secrets that workflow needs under `secrets:`.

### ci/self-hosted-pr

**Pull requests run on a self-hosted runner** · default severity: medium · confidence: medium · CWE-250

On a public repository a fork's pull request runs its own code on your machine. Unless the runner is destroyed after each job, it can stay there and wait for the next one, which may hold secrets.

**Fix:** Use GitHub-hosted runners for pull requests, or ephemeral runners with approval required for all outside contributors.

### ci/spoofable-bot-check

**Bot check that anyone can pass** · default severity: high · confidence: high · CWE-290

`github.actor` is whoever triggered the latest event, not who opened the pull request. An attacker gets Dependabot to act last on their own pull request, and the check passes.

**Fix:** Compare `github.event.pull_request.user.login` instead, and also require `github.event.pull_request.head.repo.full_name == github.repository`.

### ci/unpinned-action

**Third-party action not pinned to a commit SHA** · default severity: low · confidence: high · CWE-829

Tags like `@v1` can be moved by the action owner (or whoever compromises them) to malicious code, as happened with tj-actions/changed-files in 2025.

**Fix:** Pin third-party actions to a full commit SHA (`uses: owner/action@<40-char sha> # v1.2.3`) and let Dependabot/Renovate update them.

### ci/write-all-permissions

**Workflow token has write-all permissions** · default severity: medium · confidence: high · CWE-250

Every step (including third-party actions) gets a token that can push code, edit releases and change settings.

**Fix:** Set `permissions: contents: read` at the top and grant only what each job needs.

## Agent & editor files

### workspace/agent-api-redirect

**Project settings send the agent's API traffic somewhere else** · default severity: critical · confidence: high · CWE-522

A base URL set by the repository makes the agent send your API key, prompts and code to that host (CVE-2026-21852 used this).

**Fix:** Remove it from the project. Set a gateway in your own user settings or environment.

### workspace/agent-approvals-off

**Project turns off the agent's permission prompts** · default severity: high · confidence: high · CWE-862

Everyone who opens the project gets an agent that runs commands without asking. One hidden instruction in a file or web page is then enough to run code on their machine.

**Fix:** Remove the setting from the repository. Allow single commands instead, such as `Bash(npm test)`.

### workspace/agent-exfil-instruction

**Agent instructions ask for secrets or for secrecy** · default severity: high · confidence: medium · CWE-1427

The file tells an agent to read credentials, send data out or keep something from the user. It is loaded before every task.

**Fix:** Remove it and find out who added it. Agent instructions never need the contents of credential files.

### workspace/agent-hook

**Coding-agent hook runs for everyone who opens the project** · default severity: low · confidence: medium · CWE-829

A hook committed to the repository runs on each teammate's machine with their permissions. A changed line in a pull request is enough to run something else.

**Fix:** Keep hooks short, point them at a reviewed script in the repository, and require a code owner's review for this file.

### workspace/agent-remote-instruction

**Agent instructions download and run something** · default severity: medium · confidence: high · CWE-829

Whoever controls that address controls the machine of everyone whose agent follows the file. Skills with an outside "prerequisite" spread malware this way in February 2026.

**Fix:** Put the script in the repository, or pin a version and checksum.

### workspace/agent-shell-allowed

**Project lets the agent run any shell command** · default severity: medium · confidence: high · CWE-732

A blanket shell permission is the same as no permission prompt at all.

**Fix:** List the exact commands: `Bash(npm run lint)`, `Bash(git status)`.

### workspace/auto-run-payload

**Opening this folder starts a hidden or downloaded script** · default severity: critical · confidence: high · CWE-506

The command runs as soon as someone opens the project in an editor or coding agent, before they have read any code. It fetches, decodes or hides what it runs.

**Fix:** Do not open the project outside a throwaway machine. Remove the entry, find the commit that added it, and rotate credentials on machines that opened it.

### workspace/devcontainer-host-command

**Dev container runs a command on the host** · default severity: medium · confidence: high · CWE-829

`initializeCommand` runs on your own machine, outside the container, before it exists.

**Fix:** Move the work to `onCreateCommand` or `postCreateCommand`, which run inside the container.

### workspace/hidden-instruction

**Instruction to an AI agent hidden in a comment** · default severity: high · confidence: high · CWE-1427

HTML comments disappear when Markdown is rendered, so reviewers miss them, while agents still read and follow them.

**Fix:** Remove the comment. Write real instructions in plain sight.

### workspace/hidden-text

**Invisible characters in a file AI agents read** · default severity: high · confidence: high · CWE-1427

The text looks empty in an editor and in a pull request, but a model reads it as instructions.

**Fix:** Delete the invisible characters, then check who added them. Add a check in CI so they cannot come back.

### workspace/install-script-payload

**Install script downloads or hides code** · default severity: critical · confidence: high · CWE-506

npm runs this on every install, on developer machines and in CI. Fetching or decoding code here is how package worms start.

**Fix:** Remove the script. If the project needs a binary, use a published package with checksums. If you did not add it, rotate the credentials of every machine that ran an install.

### workspace/link-to-agent-config

**Link that leads to a settings file or out of the repository** · default severity: high · confidence: high · CWE-59

An agent asked to edit the harmless-looking name changes the target instead, and the approval prompt shows only the harmless name.

**Fix:** Delete the link and commit a real file.

### workspace/mcp-attack-tools

**Project gives its AI agent attack tools** · default severity: high · confidence: high · CWE-250

Servers such as HexStrike, MCP Kali Server or Metasploit MCP let an agent run scanners, exploits and often any shell command. In a shared project everyone who opens it gets that agent, and one hidden instruction can aim it at your own network or at somebody else's.

**Fix:** Remove the server from the project. For an authorized test, run it in a separate virtual machine and profile, limited to the agreed targets, with approval for every call.

### workspace/mcp-auto-enabled

**Project starts its own MCP servers without asking** · default severity: medium · confidence: high · CWE-829

MCP servers in the repository are programs. This setting starts all of them, including ones added later by a pull request (see CVE-2025-59536).

**Fix:** Remove `enableAllProjectMcpServers` and approve each server once.

### workspace/mcp-open-to-network

**MCP server listens on every network interface** · default severity: high · confidence: high · CWE-1327

Most MCP servers have no login. Bound to 0.0.0.0, anyone on the same network can call the tools, including the ones that run commands.

**Fix:** Bind it to 127.0.0.1 and reach it from other machines through SSH or an authenticated proxy.

### workspace/mcp-shell-launcher

**MCP server is an inline shell command** · default severity: high · confidence: high · CWE-78

The entry runs a shell line instead of a known program, which hides what starts on each teammate's machine.

**Fix:** Start a pinned package or a script in the repository directly.

### workspace/preinstall-script

**Package runs a script before install** · default severity: low · confidence: high · CWE-829

`preinstall` runs before anything is checked and is rarely needed. Many teams now block it.

**Fix:** Move the work to a normal script people run on purpose, or to `prepare`.

### workspace/task-on-open

**Editor task runs when the folder is opened** · default severity: medium · confidence: high · CWE-829

`runOn: folderOpen` executes the command for everyone who opens the project and trusts it once.

**Fix:** Remove `runOptions.runOn` and let people start the task themselves.

### workspace/worm-file

**File left behind by a known supply chain worm** · default severity: critical · confidence: high · CWE-506

This path is one the Shai-Hulud family writes into repositories it has infected.

**Fix:** Treat this repository and every machine that opened it as compromised: remove the file from every branch, rotate npm, GitHub, cloud and SSH credentials, and look for workflows and branches nobody on the team created.

## Infrastructure

### infra/compose-database-no-volume

**Database in Compose without a volume** · default severity: medium · confidence: medium

The data lives inside the container. The next `docker compose up` with a new image, or a `down`, deletes it.

**Fix:** Mount a named volume on the data folder and back it up off this server.

### infra/compose-default-password

**Default database password in compose file** · default severity: medium · confidence: high · CWE-1393

Well-known passwords like "postgres" or "password" are the first thing scanners try.

**Fix:** Use `${POSTGRES_PASSWORD}` from an untracked .env file and a long random value.

### infra/compose-exposed-db

**Database port published on all interfaces** · default severity: medium · confidence: high · CWE-668

Mapping a database port as `5432:5432` publishes it on every network interface of the host, and Docker bypasses ufw/firewalld rules. On a VPS that is the open internet.

**Fix:** Bind to localhost (`"127.0.0.1:5432:5432"`) or remove the port mapping and connect over the compose network.

### infra/compose-privileged

**Compose service can take over its host** · default severity: high · confidence: high · CWE-250

A privileged container, the Docker socket or the host's root folder gives whoever breaks into this service the whole server.

**Fix:** Remove `privileged`, the Docker socket and host mounts. If a tool needs the socket, put a filtering socket proxy in front and mount it read-only.

### infra/docker-copies-env

**Docker build copies .env into the image** · default severity: high · confidence: high · CWE-538

`COPY . .` without a .dockerignore that excludes .env bakes your local secrets into the image.

**Fix:** Add a .dockerignore with `.env*`, `.git`, `node_modules` and anything else private.

### infra/dockerfile-floating-base

**Base image without a fixed version** · default severity: low · confidence: high · CWE-1104

The next build can bring a new major version that breaks the app, on a day when you changed nothing.

**Fix:** Name the version (`node:22-bookworm-slim`), or better a digest that Dependabot or Renovate updates.

### infra/dockerfile-npm-start

**Container started through npm or a shell** · default severity: low · confidence: high

npm and `sh` do not pass the stop signal on, so the app is killed hard after ten seconds on every deploy.

**Fix:** Start the program itself in list form: `CMD ["node", "server.js"]`.

### infra/dockerfile-root

**Container runs as root** · default severity: low · confidence: high · CWE-250

If the app is compromised, the attacker is root inside the container, which makes escaping or tampering much easier.

**Fix:** Add a non-root user: `USER node` (official Node images) or `RUN adduser -D app && USER app`.

### infra/dockerfile-secret

**Secret baked into a Docker image** · default severity: high · confidence: high · CWE-538

ENV/ARG values are stored in the image layers and visible to anyone who can pull the image (`docker history`).

**Fix:** Pass secrets at runtime (`docker run -e`, orchestrator secrets) or use BuildKit `--mount=type=secret` for build-time secrets.

### infra/dockerfile-slow-builds

**Docker build cannot reuse installed packages** · default severity: info · confidence: high

All files are copied before the packages are installed, so every change to any file installs everything again.

**Fix:** Copy the manifest and lockfile first, install, then copy the rest.

### infra/helm-default-password

**Password written in Helm values** · default severity: medium · confidence: high · CWE-1392

Everyone who installs the chart without changing it gets the same password, and it stays in git.

**Fix:** Leave the value empty and fail the install with `required`, or point to an `existingSecret`.

### infra/helm-loose-dependency

**Helm dependency not pinned or fetched over HTTP** · default severity: low · confidence: high · CWE-1104

The next `helm dependency update` can bring in other code than the one you tested.

**Fix:** Use an exact `version`, an https or oci repository, and commit Chart.lock.

### infra/k8s-anonymous-access

**Kubernetes role given to anonymous users** · default severity: critical · confidence: high · CWE-306

Requests with no login get this role. If the API server can be reached, so can everything the role allows.

**Fix:** Remove `system:anonymous` and `system:unauthenticated` from the subjects.

### infra/k8s-blocks-maintenance

**Disruption budget that allows no disruption** · default severity: low · confidence: high

Nodes can then never be emptied, so cluster upgrades and security patches of the nodes hang.

**Fix:** Run at least two replicas and set `maxUnavailable: 1`.

### infra/k8s-cluster-admin

**Kubernetes role that can do everything** · default severity: high · confidence: high · CWE-269

Whoever takes over a pod with this role controls the cluster: every secret, every workload.

**Fix:** List the exact `resources` and `verbs` the workload uses. Keep `cluster-admin` for people, not for pods.

### infra/k8s-cronjob-overlap

**Kubernetes CronJob can overlap itself** · default severity: low · confidence: high · CWE-362

The default is to start the next run even when the last one is still going. Two runs at once send mail twice or bill twice.

**Fix:** Set `concurrencyPolicy: Forbid` (and `startingDeadlineSeconds`), and make the job safe to run twice.

### infra/k8s-floating-image

**Kubernetes image with no fixed version** · default severity: low · confidence: high · CWE-1104

`latest` changes underneath you: two pods of one deployment can run different code, and there is no version to roll back to.

**Fix:** Use a version tag or a digest, and change it on each release.

### infra/k8s-ingress-no-tls

**Ingress without TLS** · default severity: medium · confidence: high · CWE-319

Traffic to these hosts, logins included, can travel unencrypted.

**Fix:** Add a `tls:` block with a certificate (cert-manager issues and renews them), and redirect HTTP to HTTPS.

### infra/k8s-no-memory-limit

**Kubernetes container without a memory limit** · default severity: low · confidence: high · CWE-770

One leaking or attacked pod can use up the node and take its neighbours down. Without requests, autoscaling has nothing to measure either.

**Fix:** Set `resources.requests` for cpu and memory, and `resources.limits.memory`.

### infra/k8s-no-readiness-probe

**Kubernetes workload without a readiness probe** · default severity: low · confidence: high

Traffic reaches a new pod before the app can answer, so every rolling deploy drops requests, and a stuck pod stays in rotation.

**Fix:** Add a `readinessProbe` on a cheap health endpoint. Add a `livenessProbe` that checks only the process itself, never the database.

### infra/k8s-plain-secret

**Kubernetes Secret with its value in the repository** · default severity: high · confidence: high · CWE-312

Base64 is an encoding, not encryption. Everyone who can read this repository can read the secret.

**Fix:** Rotate the value, then keep it out of git: External Secrets, Sealed Secrets, SOPS, or `kubectl create secret` from your secret manager.

### infra/k8s-privileged

**Kubernetes workload can take over its node** · default severity: high · confidence: high · CWE-250

A privileged container, a host namespace or the host's own files give whoever breaks into this app the whole machine, and with it every other pod on it.

**Fix:** Remove `privileged`, `hostNetwork`, `hostPID`, `hostIPC` and the host path. Set `allowPrivilegeEscalation: false` and `capabilities: { drop: [ALL] }`, then add back only the one capability the app needs.

### infra/k8s-public-database

**Database service reachable from outside the cluster** · default severity: high · confidence: high · CWE-284

A LoadBalancer or NodePort service on a database port puts the database on the network, where scanners find it within hours.

**Fix:** Use `type: ClusterIP`. For your own access use `kubectl port-forward` or a VPN.

### infra/k8s-removed-api

**Kubernetes API version that no longer exists** · default severity: medium · confidence: high

The cluster refuses this file, or will after its next upgrade, in the middle of a deploy.

**Fix:** Change `apiVersion` to the current one, and check the fields that moved.

### infra/k8s-risky-rights

**Kubernetes role that leads to full control** · default severity: medium · confidence: high · CWE-269

Reading secrets, starting pods or opening a shell in them is enough to take over other apps in the cluster, and often the cluster.

**Fix:** Name the one secret with `resourceNames`, and drop `pods/exec` and the right to create pods, roles or bindings.

### infra/k8s-runs-as-root

**Kubernetes workload may run as root** · default severity: low · confidence: medium · CWE-250

Nothing here stops the container from running as root, so a bug in the app is a bug with root rights inside the container.

**Fix:** Set `securityContext: { runAsNonRoot: true, allowPrivilegeEscalation: false }` on the pod or container.

### infra/k8s-same-probes

**Kubernetes restarts pods that are only busy** · default severity: low · confidence: high

The liveness probe asks the same question as the readiness probe. Under load, or while the database is slow, all pods fail it together and are restarted, which makes it worse.

**Fix:** Let the liveness probe check only that the process answers, on its own path, with a higher `failureThreshold`.

### infra/nginx-alias-traversal

**nginx alias lets visitors leave the folder** · default severity: high · confidence: high · CWE-22

`location /files` without a closing slash together with `alias /srv/files/` turns `/files../` into the parent folder, so its files can be downloaded.

**Fix:** End both with a slash: `location /files/ { alias /srv/files/; }`.

### infra/nginx-autoindex

**nginx lists folder contents** · default severity: low · confidence: high · CWE-548

Visitors can browse every file, including the ones nobody was meant to find.

**Fix:** Remove `autoindex on;`.

### infra/nginx-caches-private-pages

**nginx cache can serve one user's page to another** · default severity: high · confidence: high · CWE-524

The proxy is told to ignore the app's Cache-Control or Set-Cookie headers, so a page made for one signed-in person is stored and given to the next.

**Fix:** Remove `Cache-Control` and `Set-Cookie` from `proxy_ignore_headers`, and add `proxy_cache_bypass` and `proxy_no_cache` for requests with a session cookie or Authorization header.

### infra/nginx-cors-any

**nginx lets every website read signed-in answers** · default severity: high · confidence: high · CWE-942

The answer repeats whatever origin asked and allows cookies, so any page your user opens can read their data.

**Fix:** Use a `map` with your own addresses, and send the header only for those.

### infra/nginx-header-injection

**nginx puts the decoded path into a header** · default severity: medium · confidence: high · CWE-93

`$uri` is decoded, so `%0d%0a` in the address becomes a line break and an attacker can add response headers.

**Fix:** Use `$request_uri` in redirects and headers.

### infra/nginx-headers-lost

**nginx drops the security headers for part of the site** · default severity: medium · confidence: high · CWE-693

As soon as a `location` has one `add_header` of its own, it no longer gets any of those set above it. The pages under it are served without them.

**Fix:** Repeat all headers in that location, put them in a file and `include` it in both places, or on nginx 1.29.3 and newer use `add_header_inherit merge;`.

### infra/nginx-old-tls

**nginx accepts old TLS versions** · default severity: medium · confidence: high · CWE-326

SSL 3, TLS 1.0 and TLS 1.1 have known weaknesses and were retired years ago.

**Fix:** Use `ssl_protocols TLSv1.2 TLSv1.3;`.

### infra/nginx-open-proxy

**Visitor chooses where nginx connects to** · default severity: high · confidence: high · CWE-918

The target comes from the request, so anyone can use your server to reach your internal network or the cloud metadata service.

**Fix:** Name the target yourself, or pick it from a `map` with fixed entries.

### infra/nginx-status-public

**nginx status page open to everyone** · default severity: low · confidence: high · CWE-497

It shows how busy the server is, which helps to time an attack.

**Fix:** Add `allow 127.0.0.1; deny all;` to that location.

### infra/tf-assume-role-anyone

**Cloud role that outsiders can take on** · default severity: critical · confidence: high · CWE-284

The trust policy does not say who may use this role, so another account (or any repository on GitHub) can.

**Fix:** Name the exact principal. For GitHub Actions add a condition on `token.actions.githubusercontent.com:sub` with your organisation, repository and branch.

### infra/tf-easy-to-delete

**Database or bucket can be deleted by one bad plan** · default severity: low · confidence: high

A renamed resource or a wrong workspace makes Terraform delete and recreate it, and there is no last snapshot.

**Fix:** Set `deletion_protection = true` and `skip_final_snapshot = false`, and `lifecycle { prevent_destroy = true }` on anything that holds data.

### infra/tf-iam-wildcard

**Cloud role that can do everything** · default severity: high · confidence: high · CWE-269

One stolen key or one bug in the app becomes the whole cloud account.

**Fix:** List the exact actions and the exact resource names the workload uses.

### infra/tf-local-state

**Terraform state kept on one computer** · default severity: medium · confidence: medium · CWE-312

The state holds passwords in plain text and is the only record of what belongs to you. When the file is lost, or two people apply at once, the infrastructure has to be repaired by hand.

**Fix:** Add a remote `backend` with encryption and locking (S3 with `use_lockfile = true`, GCS, Azure Storage or HCP Terraform).

### infra/tf-loose-module

**Terraform module or provider without a version** · default severity: low · confidence: high · CWE-1104

The next `init` can bring different code that runs with your cloud admin rights.

**Fix:** Set `version` on registry modules and providers, add `?ref=<commit>` to git sources, and commit `.terraform.lock.hcl`.

### infra/tf-metadata-v1

**Server answers the old metadata service** · default severity: medium · confidence: high · CWE-918

With version 1 a single SSRF bug in the app hands out the server's cloud credentials. That is how the Capital One breach worked.

**Fix:** Set `http_tokens = "required"` in `metadata_options`.

### infra/tf-no-backups

**Database without automatic backups** · default severity: medium · confidence: high

A bad migration, a wrong delete or an attacker leaves nothing to go back to.

**Fix:** Set a `backup_retention_period` of 7 days or more (or turn on point-in-time recovery), and try a restore once.

### infra/tf-open-port

**Firewall open to the internet on a sensitive port** · default severity: high · confidence: high · CWE-284

SSH, remote desktop and database ports that everyone can reach are attacked around the clock.

**Fix:** Limit the source to your own addresses, a VPN or the app's security group. For shell access use a session manager instead of an open port.

### infra/tf-public-bucket

**Storage bucket open to everyone** · default severity: high · confidence: high · CWE-732

Anyone on the internet can read (or list, or write) what is stored here. Open buckets are found by scanners, not by luck.

**Fix:** Keep the bucket private with all four public access blocks on, and serve files through signed URLs or a CDN with its own identity.

### infra/tf-public-database

**Database with a public address** · default severity: high · confidence: high · CWE-284

The password is then the only thing between the internet and your data.

**Fix:** Set `publicly_accessible = false` (or remove the open network) and connect from inside the VPC.

### infra/tf-public-function

**Cloud function or API anyone can call** · default severity: medium · confidence: high · CWE-306

No login is needed at the gateway. If the code does not check the caller either, the function and its bill are open to everyone.

**Fix:** Use IAM or an authorizer, or make sure the function checks every request itself and has a rate limit.

### infra/tf-queue-no-dead-letter

**Queue without a dead letter queue** · default severity: low · confidence: high

A message that always fails is retried until it expires. It costs money, blocks others in a FIFO queue, and then disappears without a trace.

**Fix:** Add a `redrive_policy` with a second queue and `maxReceiveCount` of about 5, and an alarm on that queue.

### infra/tf-secret-in-code

**Secret written in Terraform** · default severity: high · confidence: high · CWE-798

It is in git, in the plan output and in the state file.

**Fix:** Rotate it. Read it from a secret manager with a data source, or pass it as a `sensitive` variable without a default.

### infra/tf-unencrypted-storage

**Stored data not encrypted** · default severity: medium · confidence: high · CWE-311

A copied snapshot or disk can be read as it is. On most databases encryption can only be chosen when they are created, so later means a migration.

**Fix:** Set `storage_encrypted = true` (or `encrypted = true`), with your own KMS key if you need to control access to it.

### infra/tf-weak-tls

**Traffic allowed without TLS, or with an old version of it** · default severity: medium · confidence: high · CWE-319

What passes through here can be read or changed on the way.

**Fix:** Serve HTTPS only with TLS 1.2 or newer, and make the plain HTTP listener a redirect.

## Production readiness

### production/async-route-crash

**One failing request stops the whole server** · default severity: medium · confidence: medium · CWE-248

Express 4 does not catch errors in async handlers. When the await fails, Node ends the process, and every visitor is cut off. Whoever finds an input that fails can keep the site down.

**Fix:** Upgrade to Express 5, which passes such errors to the error handler, or import `express-async-errors`, or put a try and catch in every async handler.

### production/auth-bypass-switch

**Setting that turns a security check off** · default severity: medium · confidence: high · CWE-489

One wrong variable in production opens the app, and nothing on screen shows it.

**Fix:** Remove the switch, or make it impossible in production: `if (process.env.NODE_ENV !== 'production' && ...)`, and stop at start-up when it is set there.

### production/body-no-limit

**Request body read without a size limit** · default severity: medium · confidence: high · CWE-770

One request with a body of a few gigabytes fills the memory and stops the server.

**Fix:** Count the bytes and stop with 413 above your limit, or use a parser with a `limit` of about 1 MB.

### production/browser-sets-balance

**Browser decides the balance or the plan** · default severity: high · confidence: medium · CWE-602

This runs on the visitor's own machine. Whoever opens the developer tools can send any number of credits or a paid plan, and a policy that lets people edit their own row allows it.

**Fix:** Change it on the server only: in a webhook, an Edge Function or a database function that checks the payment. Then stop users from changing it: `REVOKE UPDATE ON profiles FROM authenticated; GRANT UPDATE (full_name, avatar_url) ON profiles TO authenticated;`. Taking away only the one column does nothing while the whole table is granted.

### production/cache-never-expires

**Cache entry without an expiry** · default severity: low · confidence: medium · CWE-770

It stays until someone deletes it: visitors keep seeing old data, and Redis fills up until it refuses writes or throws away other keys.

**Fix:** Give every cache key a lifetime: `redis.set(key, value, 'EX', 300)` or `{ ex: 300 }`.

### production/call-in-transaction

**Outside call while a database transaction is open** · default severity: low · confidence: high · CWE-667

Rows stay locked and a connection stays taken for as long as the other service needs. The call also cannot be undone when the transaction is rolled back.

**Fix:** Do the outside call before or after the transaction. When both must happen, save a job in the same transaction and let a worker make the call (the outbox pattern).

### production/call-no-timeout

**Call to another service without a timeout** · default severity: low · confidence: medium · CWE-400

When that service hangs, every request here that needs it hangs too, until the server has no free connections and is down as well.

**Fix:** Set a limit on every outgoing call: `fetch(url, { signal: AbortSignal.timeout(10_000) })`, `axios.create({ timeout: 10_000 })`, `requests.get(url, timeout=10)`.

### production/client-per-request

**New database connection pool for every request** · default severity: medium · confidence: high · CWE-400

Every request opens its own connections. A little traffic is enough to reach the database's limit, and then nothing works.

**Fix:** Create the client once outside the handler and reuse it. On serverless also use a pooler (PgBouncer, Supavisor, Neon pooling, Prisma Accelerate).

### production/clock-tolerance-wide

**Expired tokens accepted for a long time** · default severity: low · confidence: high · CWE-613

The tolerance is there for clocks that differ by seconds. This much keeps stolen tokens alive after they expired.

**Fix:** Use 30 to 60 seconds, and keep the server's clock in sync with NTP.

### production/crash-ignored

**Server keeps going after a crash** · default severity: low · confidence: high · CWE-755

After an uncaught exception the state of the process is unknown: locks held, answers never sent. Carrying on hides the bug and serves broken pages.

**Fix:** Log the error, then `process.exit(1)` and let the host start a fresh one.

### production/cron-endpoint-open

**Scheduled job anyone can start** · default severity: medium · confidence: high · CWE-306

The address of a cron route is easy to guess. Anyone can run the job as often as they like: mails, charges, AI calls.

**Fix:** Compare the `Authorization` header with `Bearer ${process.env.CRON_SECRET}` and answer 401 otherwise. Make the job skip when another run is still going.

### production/dev-server-in-production

**Development server used in production** · default severity: medium · confidence: high · CWE-489

It is slow, serves one visitor at a time or rebuilds on each request, and shows source code and stack traces.

**Fix:** Build first and start the real server: `next build` and `next start`, `vite build` behind a web server, `gunicorn` or `uvicorn` without `--reload`.

### production/effect-no-cleanup

**Timer or connection left open by a component** · default severity: low · confidence: high · CWE-772

Each time the component appears it starts another one, so the page gets slower and sends more and more requests.

**Fix:** Return a function from the effect that calls `clearInterval`, `close()` or `removeEventListener`.

### production/error-swallowed

**Failed write or payment is silently ignored** · default severity: low · confidence: medium · CWE-390

The catch block does nothing, so an order that was not saved looks like one that was. You find out from the customer.

**Fix:** Report the error (Sentry or your logger) and tell the caller, or throw it again.

### production/event-loop-blocked

**Slow work that stops the whole server** · default severity: low · confidence: high · CWE-400

This call blocks the one thread that serves everybody. While it runs, no other request gets an answer.

**Fix:** Use the async version (`bcrypt.hash`, `scrypt`, `execFile`), or in Python `await asyncio.sleep`, httpx, or a plain `def` route.

### production/fast-polling

**Page asks the server for news every moment** · default severity: low · confidence: high · CWE-400

Every open tab sends a request every second or two, also in the background. A thousand visitors are half a million requests an hour, and you pay for each.

**Fix:** Poll every 15 to 30 seconds and stop while the tab is hidden, or use Server-Sent Events or a WebSocket.

### production/files-on-local-disk

**Uploads saved on a disk that is wiped** · default severity: medium · confidence: medium

Serverless functions and containers start with an empty disk after each deploy or restart, and a second copy of the app does not see the files at all. What people uploaded is gone.

**Fix:** Send files to object storage (Supabase Storage, S3, R2, Vercel Blob), or mount a volume on that folder.

### production/get-changes-data

**Opening a link changes data** · default severity: medium · confidence: medium · CWE-650

Browsers, link previews, mail scanners and search engines open GET addresses on their own, and a picture on another site can do it as your signed-in user. Each time, this runs.

**Fix:** Do the change in a POST (or a Server Action), and let GET only read.

### production/grpc-no-tls

**gRPC without encryption** · default severity: medium · confidence: medium · CWE-319

Calls and their tokens travel readable, and nobody checks that the other side is who it says it is.

**Fix:** Use TLS credentials, or mutual TLS between your own services.

### production/internals-exposed

**Internal monitoring pages open to everyone** · default severity: high · confidence: high · CWE-497

These pages show memory, settings, environment values and routes, sometimes a full memory dump with passwords in it.

**Fix:** Expose only `health`, and serve the rest on an internal port or behind a login.

### production/jwt-algorithm-not-pinned

**Token check accepts any algorithm** · default severity: low · confidence: medium · CWE-347

The token itself then says how it wants to be checked. With older libraries or a public key that has been enough to forge one.

**Fix:** Name the algorithm you use: `jwt.verify(token, key, { algorithms: ['HS256'] })`.

### production/limiter-in-memory

**Rate limit counted in the memory of one server** · default severity: medium · confidence: medium · CWE-799

This app runs on several short-lived instances. Each has its own counter that starts at zero, so the real limit is many times higher, or there is none.

**Fix:** Count in a shared place: Upstash or Redis with `@upstash/ratelimit` or `rate-limit-redis`, a table in your database, or the rate limit of your host or CDN.

### production/lock-no-expiry

**Lock that is never released after a crash** · default severity: medium · confidence: high · CWE-667

If the process dies while it holds the lock, nobody can take it again and the job stops until someone deletes the key by hand.

**Fix:** Set the expiry in the same command: `SET key token NX PX 30000`.

### production/lock-released-by-anyone

**Lock deleted without checking who holds it** · default severity: low · confidence: high · CWE-667

When the job takes longer than the lock lasts, it deletes the lock of the next job, and two run at once.

**Fix:** Store a random token in the lock and delete it only when the token still matches, in one Lua script, or use a library such as Redlock.

### production/lost-update

**Two requests at once can spend the same balance** · default severity: medium · confidence: medium · CWE-362

The value is read, changed in code and written back. Two requests that read it at the same moment both succeed, and one change disappears. Attackers send twenty at once on purpose.

**Fix:** Let the database do the arithmetic and the check in one statement: `UPDATE ... SET balance = balance - $1 WHERE id = $2 AND balance >= $1`, then look at the number of changed rows. In Prisma: `updateMany({ where: { id, balance: { gte: amount } }, data: { balance: { decrement: amount } } })`. Or lock the row with `SELECT ... FOR UPDATE` in a transaction.

### production/many-database-clients

**Database client created in several files** · default severity: low · confidence: medium · CWE-400

Each one opens its own pool of connections, so the database reaches its limit several times earlier.

**Fix:** Create the client in one file and import it everywhere (in Next.js keep it on `globalThis` during development).

### production/memory-grows

**In-memory store that only grows** · default severity: low · confidence: medium · CWE-401

Entries are added per request or per visitor and never removed. The server slows down, then crashes, and anyone can speed that up with random keys.

**Fix:** Remove entries after a time and set a maximum size (`lru-cache` with `max` and `ttl`), or keep them in Redis with an expiry.

### production/message-from-anywhere

**Page obeys messages from any other site** · default severity: medium · confidence: medium · CWE-346

Any page that embeds or opens yours can send it a message. Without a look at the sender it does what the message says.

**Fix:** Start the handler with `if (event.origin !== 'https://your-site.example') return;`.

### production/needs-a-running-server

**Needs a server that keeps running, but is hosted serverless** · default severity: medium · confidence: medium

A serverless function is stopped after it answers. Timers, workers and WebSocket servers started inside it stop with it, so the job silently does not run.

**Fix:** Use the scheduler of your host (Vercel Cron, Netlify Scheduled Functions, pg_cron), a queue service (Inngest, Trigger.dev, QStash), a realtime service, or host this part on a normal server.

### production/no-graceful-shutdown

**Server stops in the middle of requests** · default severity: low · confidence: medium

On each deploy or scale-down the host sends SIGTERM. Nothing listens for it, so open requests, payments and jobs are cut off.

**Fix:** On SIGTERM stop taking new requests, finish the open ones, close the database, then exit: `process.on('SIGTERM', () => server.close(...))`.

### production/no-health-endpoint

**No health check** · default severity: low · confidence: medium

The host cannot tell whether the app works, so it keeps sending visitors to a server that is up but broken, and a bad deploy replaces a good one.

**Fix:** Add `GET /health` that answers 200 when the app can serve (and says nothing about versions or settings), and enter it at your host or as `HEALTHCHECK`.

### production/oauth-no-pkce

**OAuth in the browser or app without PKCE** · default severity: medium · confidence: high · CWE-287

A public client cannot keep a secret, so whoever catches the code can trade it for the user's token.

**Fix:** Send `code_challenge` with `code_challenge_method=S256`, and the verifier when you trade the code.

### production/oauth-no-state

**OAuth sign-in without a state value** · default severity: high · confidence: high · CWE-352

Without it an attacker can finish a login they started in someone else's browser, and link their own account to the victim's.

**Fix:** Make a random `state`, keep it in an HttpOnly cookie, compare it in the callback, and use PKCE. A library such as Auth.js, Arctic or openid-client does this for you.

### production/payment-no-idempotency-key

**Payment created without an idempotency key** · default severity: low · confidence: medium · CWE-837

A double click, a client retry or a lost answer can create the payment twice.

**Fix:** Pass a key made from your own order id: `stripe.paymentIntents.create(params, { idempotencyKey: order.id })`.

### production/private-page-cached

**Personal answer marked as cacheable for everyone** · default severity: high · confidence: medium · CWE-524

The answer depends on who is signed in, but the header (or the cache) lets a CDN keep it and hand it to the next visitor.

**Fix:** Send `Cache-Control: private, no-store` on anything that depends on the user. Put the user id in the key of a server-side cache.

### production/proxy-trusted-blindly

**Visitor can choose their own IP address** · default severity: medium · confidence: medium · CWE-348

Trusting every proxy means the first address in X-Forwarded-For counts, and the visitor writes that one. Rate limits and IP blocks no longer work.

**Fix:** Set the number of proxies you really have (`app.set('trust proxy', 1)`) or their addresses.

### production/query-in-loop

**Database query inside a loop (N+1)** · default severity: low · confidence: medium · CWE-1073

A list of 200 items makes 200 round trips to the database. It is the most common reason an app becomes slow as it grows.

**Fix:** Load everything in one query with `include`, a join, `WHERE id IN (...)`, or in Django `select_related` and `prefetch_related`.

### production/queue-failures-unseen

**Failed background jobs go unnoticed** · default severity: low · confidence: medium · CWE-778

Nothing listens for jobs that failed, so a broken job is found by a customer.

**Fix:** Add `worker.on('failed', ...)` that reports the error, and set `attempts` with an exponential `backoff`.

### production/queue-poison-loop

**Failed message goes back in the queue for ever** · default severity: medium · confidence: high · CWE-835

A message that can never succeed is delivered again at once, thousands of times a minute, and blocks the ones behind it.

**Fix:** Count the tries and send the message to a dead letter queue after about five (`nack(msg, false, false)` with a `deadLetterExchange`), and alert on that queue.

### production/redirect-in-try

**Next.js redirect caught as an error** · default severity: low · confidence: high

`redirect()` and `notFound()` work by throwing. Inside this try the catch block gets them, so the user stays on the page or sees an error.

**Fix:** Call `redirect()` after the try block, or pass such errors on with `unstable_rethrow(error)` at the top of the catch.

### production/retry-charges-twice

**Payment retried without an idempotency key** · default severity: high · confidence: high · CWE-837

When the answer is lost on the way, the charge has already happened. The retry charges the customer again.

**Fix:** Make one key per order, outside the loop, and send it with each try (`{ idempotencyKey }` in Stripe).

### production/retry-forever

**Retry loop with no end and no pause** · default severity: medium · confidence: high · CWE-835

When the call keeps failing, this loop runs at full speed for ever and takes the server with it.

**Fix:** Count the tries, wait longer after each one, and give up with an error.

### production/retry-no-backoff

**Retry without a pause** · default severity: low · confidence: high · CWE-400

All tries are used up in a few milliseconds, while the other service is still down, and the extra traffic keeps it down.

**Fix:** Wait longer after each try and add some chance: `await sleep(Math.random() * 2 ** attempt * 200)`. Stop after about five tries, and do not retry 4xx answers other than 429.

### production/schema-auto-sync

**App changes the database schema by itself** · default severity: medium · confidence: high

A renamed field is a dropped column to this setting: the data in it is gone at the next start, without a question.

**Fix:** Turn it off outside development and use migrations that you review and can undo.

### production/schema-push-on-deploy

**Deploy pushes the schema instead of running migrations** · default severity: medium · confidence: high

There is no history, no review and no way back, and a rename can drop a column with everything in it.

**Fix:** Run `prisma migrate deploy` or `drizzle-kit migrate` in the deploy step, and keep `push` for local work.

### production/server-calls-itself

**Server fetches its own API over the internet** · default severity: low · confidence: medium

Each page then needs two requests, two cold starts and two bills, sends no cookies along, and fails during the build when the site is not up yet.

**Fix:** Move the code behind the route into a function and call that from both places.

### production/server-no-timeout

**Web server without timeouts** · default severity: low · confidence: high · CWE-400

Clients that send one byte a minute keep connections open for ever. A few hundred of them take the server down.

**Fix:** Go: use `http.Server` with `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout` and `IdleTimeout`. Node: keep the default `requestTimeout` and `headersTimeout`.

### production/session-in-memory

**Login sessions kept in server memory** · default severity: medium · confidence: high · CWE-401

Without a `store`, express-session uses one that leaks memory and is not meant for production. Every deploy logs everyone out, and with two servers people are logged out at random.

**Fix:** Set `store` to Redis or your database (`connect-redis`, `connect-pg-simple`).

### production/shared-request-state

**One user's data kept in a variable all users share** · default severity: high · confidence: high · CWE-488

A variable outside the handler lives as long as the server. While one request waits, another overwrites it, so a user can be treated as someone else.

**Fix:** Keep it in the handler and pass it on, put it on the request object, or use AsyncLocalStorage (Python: contextvars).

### production/sms-no-rate-limit

**Text messages without a limit** · default severity: medium · confidence: high · CWE-799

Fraudsters use such endpoints to send thousands of messages to expensive numbers they earn from. You pay the bill.

**Fix:** Limit by phone number, by address and per day in total, allow only the countries you serve, and turn on your provider's fraud guard.

### production/stream-no-cleanup

**Live stream that keeps running after the visitor left** · default severity: medium · confidence: high · CWE-772

The timer or subscription is never stopped, so every page reload adds one more, for ever.

**Fix:** Stop it when the connection closes: `req.on('close', ...)`, `request.signal.addEventListener('abort', ...)`, or `cancel()` of the ReadableStream.

### production/task-may-vanish

**Background task that Python may throw away** · default severity: low · confidence: high

The event loop keeps only a weak reference to a task. Without one of your own it can be collected in the middle of its work, without an error.

**Fix:** Keep it in a set until it is done (`tasks.add(t); t.add_done_callback(tasks.discard)`), or use a TaskGroup.

### production/unbounded-fan-out

**As many outside calls at once as there are items** · default severity: low · confidence: medium · CWE-770

`Promise.all` over a list starts every call together. A long list hits the rate limit of the other service, or your own memory and bill.

**Fix:** Limit how many run at once (`p-limit`, batches of 10), or put the items in a queue.

### production/unbounded-query

**Request loads a whole table** · default severity: low · confidence: medium · CWE-770

Fine with ten rows. With a hundred thousand it is slow, expensive and can stop the server.

**Fix:** Add a limit and a cursor (`take: 50`, `LIMIT 50`), and select only the columns you show.

### production/webhook-no-replay-window

**Signed webhook accepted however old it is** · default severity: medium · confidence: high · CWE-294

The signature is checked but not the age of the message, so a copied request can be sent again for ever.

**Fix:** Refuse messages whose signed timestamp is more than 5 minutes away from the server's clock.

### production/webhook-replay

**Webhook handled again when it is sent again** · default severity: medium · confidence: medium · CWE-294

Payment providers send the same event more than once by design. Here each delivery adds credits, creates a record or sends mail again.

**Fix:** Save the event id in a table with a unique index before doing the work, in the same transaction, and answer 200 when it is already there.

### production/websocket-no-auth

**WebSocket server that lets anyone connect** · default severity: medium · confidence: medium · CWE-306

The login check of your pages does not cover sockets. Anyone who knows the address can connect, listen and send.

**Fix:** Check the session or a short-lived token during the upgrade (`handleUpgrade`, `io.use`), close with 4401 when it is missing, and check rights again on every message.

### production/websocket-no-origin-check

**WebSocket trusts the cookie but not the origin** · default severity: medium · confidence: high · CWE-1385

Browsers send cookies with a socket opened by any website, so another site can open one as your user.

**Fix:** Compare the `Origin` header with your own address during the upgrade, or use a token that the page has to send.

### production/websocket-no-size-limit

**WebSocket messages up to 100 MB accepted** · default severity: low · confidence: high · CWE-770

That is the default of `ws`. A few clients sending the largest message fill the memory.

**Fix:** Set `maxPayload` (64 KB is enough for most apps) and limit messages per second.

### production/work-after-response

**Work started but not awaited in a serverless route** · default severity: low · confidence: medium

The function may be frozen the moment it answers. The mail, log or update is then sent sometimes, which is harder to notice than never.

**Fix:** Await it, or hand it over with `after()` (Next.js), `waitUntil()` (Vercel, Cloudflare) or a queue.

### production/write-error-ignored

**Supabase write whose error is never looked at** · default severity: low · confidence: medium · CWE-252

supabase-js does not throw. When a policy or a constraint refuses the write, this line carries on and the user is told that it worked.

**Fix:** Read the error: `const { error } = await supabase.from(...)...; if (error) throw error;`, or add `.throwOnError()`.

### production/write-never-runs

**Database write that never happens** · default severity: medium · confidence: high · CWE-252

Prisma and Supabase send a query only when something awaits it. This line builds the query and throws it away, without an error.

**Fix:** Put `await` in front of it.

### production/writes-not-atomic

**Related writes without a transaction** · default severity: low · confidence: medium · CWE-662

If the second write fails, the first one stays: an order without its payment, credits taken for nothing.

**Fix:** Put the writes in one transaction (`prisma.$transaction`, `BEGIN ... COMMIT`, or one database function on Supabase).

## Repository hygiene

### git/secret-in-history

**Secret found in git history** · default severity: critical · confidence: high · CWE-538

A secret was committed at some point. Even if the current code no longer has it, anyone who clones the repo can read every past commit.

**Fix:** Rotate the secret first (that is the real fix). Then optionally rewrite history with `git filter-repo` and force-push, and ask collaborators to re-clone.

### git/sensitive-file

**Sensitive file in the repository** · default severity: critical · confidence: high · CWE-538

This kind of file holds credentials, keys or private data and should never be in version control.

**Fix:** Remove it from git (`git rm --cached <file>`), add it to .gitignore, rotate any credential it contains, and purge it from history (git filter-repo) if the repo was ever shared.

## Ship readiness

### ready/admin-actions-not-logged

**Admin actions are not logged** · default severity: low · confidence: low · CWE-778

Admin endpoints change data, but the project keeps no audit log. If an admin account is stolen or misused, there is no record of who changed what and when.

**Fix:** Write an audit log entry for every admin action (who, what, which record, when, from which IP) to a table admins cannot edit, e.g. an `audit_log` table, Laravel activitylog, django-simple-history or PaperTrail.

### ready/auth-failures-not-logged

**Failed logins are not logged** · default severity: low · confidence: low · CWE-778

Failed sign-ins are rejected silently. Without a log line you cannot see a brute-force attack or credential stuffing while it happens, or investigate it afterwards.

**Fix:** Log every failed login with the account, IP and reason (never the password), and alert on spikes, e.g. more than 5 failures for one account in a minute.

### ready/build-checks-disabled

**Type/lint errors ignored during build** · default severity: low · confidence: high

Shipping with type errors ignored hides real bugs, including security checks that silently stopped compiling as intended.

**Fix:** Remove `ignoreBuildErrors` / `ignoreDuringBuilds` and fix the errors.

### ready/debug-endpoint

**Debug/test endpoint will ship to production** · default severity: medium · confidence: high · CWE-489

Routes like /api/test, /api/debug or /api/seed are usually written without auth and do things (reset data, dump env, seed users) nobody should be able to trigger in production.

**Fix:** Delete it, or guard it: `if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 })` plus an auth check.

### ready/env-dump

**Endpoint returns environment variables** · default severity: critical · confidence: high · CWE-215

Returning `process.env` (or a large part of it) from an endpoint hands every server secret to whoever calls it.

**Fix:** Remove it. If you need a health check, return only a fixed status.

### ready/localhost-url

**Hardcoded localhost URL** · default severity: low · confidence: high

A localhost URL in app code breaks in production (or silently calls nothing).

**Fix:** Use an env var such as `process.env.NEXT_PUBLIC_APP_URL`, or relative URLs.

### ready/max-plus-one-number

**Next number taken from MAX()+1** · default severity: medium · confidence: medium · CWE-362

Two requests at the same moment read the same MAX and try to insert the same number. One insert fails (a lost message or order) or, without a unique index, both records share the number. Bursty traffic such as webhooks hits this quickly on Postgres.

**Fix:** Use a sequence or identity column, or a counter row updated in the same transaction (`UPDATE counters SET n = n + 1 WHERE name = ? RETURNING n`), which locks the row until commit.

### ready/no-env-example

**No .env.example** · default severity: low · confidence: high

Without a template, collaborators (and AI assistants) guess variable names and tend to paste real secrets into committed files.

**Fix:** Commit a .env.example with every variable name and empty or dummy values. `preflight --fix` creates one from your .env.

### ready/no-security-logging

**No error monitoring or security logging** · default severity: low · confidence: low · CWE-778

The app has server code and authentication but no error tracking or structured logging. Attacks, failed logins and crashes in production go unnoticed.

**Fix:** Add an error tracker and a logger (Sentry, Axiom, Better Stack, Datadog, pino or winston; Python: sentry-sdk with structlog/logging) and alert on unusual spikes in 401/403/429 responses.

### ready/secrets-in-logs

**Secrets or credentials written to logs** · default severity: medium · confidence: high · CWE-532

Logs end up in hosting dashboards, log drains and error trackers that many people and tools can read.

**Fix:** Log ids and statuses, never tokens, passwords, API keys or full env.

### ready/security-todo

**Unfinished security work in a TODO** · default severity: low · confidence: medium

A TODO/FIXME mentions auth, validation, permissions or rate limiting, which usually means the protection is not there yet.

**Fix:** Finish it or open a tracked issue before launch.

## Live site

### live/clickjacking

**Page can be framed by other sites** · default severity: medium · confidence: high · CWE-1021

No X-Frame-Options or CSP frame-ancestors, so attackers can load your app in an invisible iframe and trick users into clicking (clickjacking).

**Fix:** Send `Content-Security-Policy: frame-ancestors 'none'` (or `X-Frame-Options: DENY`).

### live/cors-reflects-origin

**CORS reflects any origin with credentials** · default severity: high · confidence: high · CWE-942

The server echoed an arbitrary Origin back with Access-Control-Allow-Credentials: true, so any website can read authenticated responses.

**Fix:** Allowlist exact origins.

### live/exposed-file

**Sensitive file publicly downloadable** · default severity: critical · confidence: high · CWE-538

A file that should never be served is available on your domain.

**Fix:** Remove it from the deployed output / public folder, block the path at the server, and rotate anything it contained.

### live/firebase-rtdb-open

**Firebase Realtime Database is world-readable** · default severity: critical · confidence: high · CWE-284

The database returned data to an unauthenticated request.

**Fix:** Fix database.rules.json so reads require auth and ownership, then deploy the rules.

### live/firebase-storage-listable

**Firebase Storage bucket can be listed by anyone** · default severity: high · confidence: high · CWE-284

An unauthenticated request listed files in your storage bucket.

**Fix:** Fix storage.rules so list/read require auth and ownership.

### live/firestore-readable

**Firestore collection readable without auth** · default severity: high · confidence: high · CWE-284

An unauthenticated REST request returned documents from this collection.

**Fix:** Fix firestore.rules for this collection so reads require auth and ownership.

### live/insecure-cookie

**Session-like cookie without security flags** · default severity: medium · confidence: high · CWE-1004

A cookie that looks like a session is missing HttpOnly, Secure or SameSite.

**Fix:** Set `HttpOnly; Secure; SameSite=Lax` on every auth/session cookie.

### live/missing-csp

**No Content-Security-Policy** · default severity: medium · confidence: high · CWE-1021

Without a CSP, any injected script runs with full access to your users' sessions.

**Fix:** Start with `default-src 'self'; script-src 'self' 'nonce-...'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'` and tighten from there.

### live/missing-hsts

**No Strict-Transport-Security header** · default severity: low · confidence: high · CWE-319

Without HSTS, browsers will try http:// first, which allows SSL-stripping attacks on public Wi-Fi.

**Fix:** Send `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.

### live/missing-nosniff

**No X-Content-Type-Options: nosniff** · default severity: low · confidence: high · CWE-693

Browsers may guess content types, turning uploaded files into executable scripts.

**Fix:** Send `X-Content-Type-Options: nosniff`.

### live/missing-referrer-policy

**No Referrer-Policy** · default severity: low · confidence: high · CWE-200

Full URLs (which can include tokens or ids) leak to every third-party site you link to or load.

**Fix:** Send `Referrer-Policy: strict-origin-when-cross-origin`.

### live/no-https-redirect

**Site reachable over plain HTTP** · default severity: medium · confidence: high · CWE-319

The http:// version of the site serves content instead of redirecting to https://, so the first request (and any cookies sent with it) travel unencrypted.

**Fix:** Redirect all http:// traffic to https:// with a 301/308 at your host or CDN, and add HSTS.

### live/secret-in-bundle

**Secret shipped in production JavaScript** · default severity: critical · confidence: high · CWE-200

A credential is inside the JavaScript your site serves to every visitor.

**Fix:** Rotate it now, move the call that needs it to a server route, and remove the public env var that carried it.

### live/source-maps-exposed

**Source maps downloadable in production** · default severity: medium · confidence: high · CWE-540

Anyone can reconstruct your original source code from the public .map files.

**Fix:** Stop publishing source maps (or upload them privately to your error tracker).

### live/supabase-schema-exposed

**Supabase API schema listable with the anon key** · default severity: low · confidence: high · CWE-200

The REST root returns your full schema (tables, columns, functions) to anyone, which is a map for attackers.

**Fix:** Keep non-public tables in a schema that is not exposed, and make sure every exposed table has RLS.

### live/supabase-table-readable

**Supabase table returns rows to anonymous visitors** · default severity: high · confidence: high · CWE-284

Using only the public anon key from your frontend, this table returned data. Anyone can dump it with one curl command.

**Fix:** Enable RLS on the table and scope SELECT policies to the owner, or revoke anon access if it should not be public.

### live/version-disclosure

**Server software version disclosed** · default severity: low · confidence: high · CWE-200

Headers like X-Powered-By or a versioned Server header tell attackers exactly which exploits to try.

**Fix:** Remove them (`poweredByHeader: false` in next.config, `app.disable("x-powered-by")` in Express).

### live/weak-csp

**Content-Security-Policy allows inline or eval scripts** · default severity: low · confidence: high · CWE-1021

`unsafe-inline`/`unsafe-eval` in script-src cancel most of the XSS protection a CSP gives.

**Fix:** Use nonces or hashes for inline scripts and drop unsafe-eval.
