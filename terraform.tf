terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 5"
    }
    cloudflare = {
      source = "cloudflare/cloudflare"
      version = "~> 5"
    }
  }

  backend "azurerm" {
    use_oidc         = true
    use_azuread_auth = true
  }

  required_version = "~> 1.17.0"
}

provider "azurerm" {
  features {}
}

provider "cloudflare" {
  base_url = var.resource_deployment_api_url
}

data "azurerm_subscription" "current" {}

data "cloudflare_account" "primary" {
  filter = {
    name = "ryanjpridgen"
  }
}
