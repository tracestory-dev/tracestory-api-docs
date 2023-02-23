const { Stack, Duration } = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
const s3deploy = require('aws-cdk-lib/aws-s3-deployment');
const ACM = require('aws-cdk-lib/aws-certificatemanager');
const cloudfront = require('aws-cdk-lib/aws-cloudfront');
const origins = require('aws-cdk-lib/aws-cloudfront-origins');
const { NODE_ENV } = process.env;

const DOMAIN = 'api-doc.tracestory.com';

class InfrastructureStack extends Stack {
  /**
   *
   * @param {cdk.Construct} scope
   * @param {string} id
   * @param {cdk.StackProps=} props
   */
  constructor(scope, id, props) {
    super(scope, id, props);

    const s3Bucket = new s3.Bucket(this, `tracestory-api-doc`, {
      versioned: false,
      websiteIndexDocument: 'index.html',
      publicReadAccess: true,
    });
    // The code that defines your stack goes here
    const arn = 'arn:aws:acm:us-east-1:682389050817:certificate/b4fddeb7-9461-443d-be3c-92ef5bb75a65';
    const certificate = ACM.Certificate.fromCertificateArn(this, 'Certificate', arn);

    const cachePolicy = new cloudfront.CachePolicy(this, `tracestory-api-doc-cache-policy`, {
      cachePolicyName: `tracestory-api-doc-cache-policy`,
      comment: 'A default policy',
      defaultTtl: Duration.days(14),
      minTtl: Duration.minutes(1),
      maxTtl: Duration.days(7),
      cookieBehavior: cloudfront.CacheCookieBehavior.all(),
      enableAcceptEncodingGzip: true,
      enableAcceptEncodingBrotli: true,
    });

    const distribution = new cloudfront.Distribution(this, `tracestory-api-doc-cdn`, {
      defaultBehavior: {
        origin: new origins.S3Origin(s3Bucket),
        cachePolicy,
      },
      domainNames: [DOMAIN],
      certificate,
    });

    new s3deploy.BucketDeployment(this, `tracestory-api-doc-deploy`, {
      sources: [s3deploy.Source.asset(__dirname + '/../../build')],
      destinationBucket: s3Bucket,
      memoryLimit: 128,
      distribution,
    });
  }
}

module.exports = { InfrastructureStack };
