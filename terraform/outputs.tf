output "api_gateway_url" {
  description = "API Gateway URL"
  value       = "${aws_api_gateway_deployment.upload_deployment.invoke_url}/upload"
}

output "frontend_url" {
  description = "Frontend website URL"
  value       = "http://${aws_s3_bucket.frontend_bucket.bucket}.s3-website-${var.aws_region}.amazonaws.com"
}

output "photo_bucket_name" {
  description = "S3 bucket name for photos"
  value       = aws_s3_bucket.photo_bucket.bucket
}