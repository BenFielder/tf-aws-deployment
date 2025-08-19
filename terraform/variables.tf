variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "eu-west-2"
}

variable "bucket_name" {
  description = "Name of the S3 bucket"
  type        = string
  default     = "my-photo-bucket-bfielder-test"
}

variable "app_name" {
  description = "Application name"
  type        = string
  default     = "photo-upload-app"
}