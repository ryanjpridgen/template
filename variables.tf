variable "resource_deployment_api_url" {
  type = string
}

variable "environment" {
  type = string

  validation {
    condition     = contains(["Development", "Production"], var.environment)
    error_message = "The environment must be one of Development or Production."
  }
}

variable "resource_group_name" {
  type        = string
  description = "The name of the resource group present in each environment for this repo module's resources."
}