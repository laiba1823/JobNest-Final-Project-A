const awsmobile = {
  aws_project_region: 'eu-north-1', // Your AWS region
  aws_user_files_s3_bucket: 'expo-app-uploads', // Your S3 bucket name
  aws_user_files_s3_bucket_region: 'eu-north-1', // The region where your bucket is located
  Storage: {
    AWSS3: {
      bucket: 'expo-app-uploads', // Your S3 bucket name
      region: 'eu-north-1', // The region where your bucket is located
    },
  },
};

export default awsmobile;
