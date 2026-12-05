import { env } from '../config/env';
import { S3CloudProvider } from './../../app/pkg/cloud/s3.cloud';

export const s3CloudProvider = new S3CloudProvider({
    region: env.aws.region,
    secretAccessKey: env.aws.secretKey,
    accessKey: env.aws.accessKey,
    bucketName: env.aws.bucketName,
})