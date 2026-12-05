"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3CloudProvider = void 0;
const env_1 = require("../config/env");
const s3_cloud_1 = require("./../../app/pkg/cloud/s3.cloud");
exports.s3CloudProvider = new s3_cloud_1.S3CloudProvider({
    region: env_1.env.aws.region,
    secretAccessKey: env_1.env.aws.secretKey,
    accessKey: env_1.env.aws.accessKey,
    bucketName: env_1.env.aws.bucketName,
});
