import { DefaultAzureCredential } from "@azure/identity"
import { appendFileSync } from 'node:fs';

export function assignGithubEnv(variable: string, value: string) {
  if (!process.env.GITHUB_ENV) {
    throw new Error("Unablento locate github environment.")
  }
  appendFileSync(process.env.GITHUB_ENV, `${variable}=${value}\n`);
}

const credential = new DefaultAzureCredential();

const token = await credential.getToken(
  `api://ResourceDeployment/.default`
);

if (!token) {
  throw new Error("Unable to acquire Function API token");
}

assignGithubEnv("CLOUDFLARE_API_TOKEN", token.token)
assignGithubEnv("TF_VAR_resource_deployment_api_url", "https://func-api-nlrsuqltcbxcm.azurewebsites.net/api/cloudflare")
