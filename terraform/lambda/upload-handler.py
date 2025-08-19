import json
import boto3
import base64
import uuid
import os
from datetime import datetime

s3_client = boto3.client('s3')

def lambda_handler(event, context):
    try:
        # Parse the request body
        if event.get('isBase64Encoded', False):
            body = base64.b64decode(event['body'])
        else:
            body = json.loads(event['body'])
        
        # Extract file data
        file_content = base64.b64decode(body['file'])
        file_name = body.get('fileName', f'photo-{uuid.uuid4().hex}.jpg')
        content_type = body.get('contentType', 'image/jpeg')
        
        # Generate unique filename
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        unique_filename = f"{timestamp}_{file_name}"
        
        # Upload to S3
        bucket_name = os.environ['BUCKET_NAME']
        s3_client.put_object(
            Bucket=bucket_name,
            Key=unique_filename,
            Body=file_content,
            ContentType=content_type
        )
        
        return {
            'statusCode': 200,
            'headers': {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'OPTIONS,POST'
            },
            'body': json.dumps({
                'message': 'File uploaded successfully',
                'fileName': unique_filename,
                'bucket': bucket_name
            })
        }
        
    except Exception as e:
        return {
            'statusCode': 500,
            'headers': {
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': str(e)
            })
        }