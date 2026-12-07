import { App, Stack, CfnParameter, CfnCondition, CfnOutput, Fn, Aws, Token, CfnRule } from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cf from 'aws-cdk-lib/aws-cloudfront';
import * as dns from 'aws-cdk-lib/aws-route53';

// L1 constructs deliberately mirror infra/site.yaml for side-by-side reading.
const app = new App();
const stack = new Stack(app, 'BlueprintSite', { description: 'AWS Blueprint learning sample. Read samples/README.md before deploying.' });
const domain = new CfnParameter(stack, 'DomainName', { type: 'String', default: '' });
const certificate = new CfnParameter(stack, 'CertificateArn', { type: 'String', default: '', allowedPattern: '^$|^arn:aws:acm:us-east-1:[0-9]{12}:certificate/.+$' });
const zone = new CfnParameter(stack, 'HostedZoneId', { type: 'String', default: '' });
new CfnRule(stack, 'DomainCertificatePair', { assertions: [{ assert: Fn.conditionOr(Fn.conditionAnd(Fn.conditionEquals(domain.valueAsString, ''), Fn.conditionEquals(certificate.valueAsString, ''), Fn.conditionEquals(zone.valueAsString, '')), Fn.conditionAnd(Fn.conditionNot(Fn.conditionEquals(domain.valueAsString, '')), Fn.conditionNot(Fn.conditionEquals(certificate.valueAsString, '')))), assertDescription: 'Set both domain and certificate, or leave all domain parameters empty.' }] });
const hasDomain = new CfnCondition(stack, 'HasDomain', { expression: Fn.conditionNot(Fn.conditionEquals(domain.valueAsString, '')) });
const hasDns = new CfnCondition(stack, 'HasDns', { expression: Fn.conditionAnd(hasDomain, Fn.conditionNot(Fn.conditionEquals(zone.valueAsString, ''))) });
const bucket = new s3.CfnBucket(stack, 'SiteBucket', {
  ownershipControls: { rules: [{ objectOwnership: 'BucketOwnerEnforced' }] },
  publicAccessBlockConfiguration: { blockPublicAcls: true, blockPublicPolicy: true, ignorePublicAcls: true, restrictPublicBuckets: true },
  bucketEncryption: { serverSideEncryptionConfiguration: [{ serverSideEncryptionByDefault: { sseAlgorithm: 'AES256' } }] }
});
const oac = new cf.CfnOriginAccessControl(stack, 'OriginAccess', { originAccessControlConfig: {
  name: `${stack.stackName}-origin`, originAccessControlOriginType: 's3', signingBehavior: 'always', signingProtocol: 'sigv4'
} });
const cache = new cf.CfnCachePolicy(stack, 'CachePolicy', { cachePolicyConfig: {
  name: `${stack.stackName}-cache`, minTtl: 0, defaultTtl: 300, maxTtl: 86400,
  parametersInCacheKeyAndForwardedToOrigin: {
    enableAcceptEncodingBrotli: true, enableAcceptEncodingGzip: true,
    cookiesConfig: { cookieBehavior: 'none' }, headersConfig: { headerBehavior: 'none' }, queryStringsConfig: { queryStringBehavior: 'none' }
  }
} });
const headers = new cf.CfnResponseHeadersPolicy(stack, 'SecurityHeaders', { responseHeadersPolicyConfig: {
  name: `${stack.stackName}-headers`, securityHeadersConfig: {
    contentSecurityPolicy: { override: true, contentSecurityPolicy: "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'" },
    contentTypeOptions: { override: true }, frameOptions: { frameOption: 'DENY', override: true },
    referrerPolicy: { referrerPolicy: 'no-referrer', override: true },
    strictTransportSecurity: { accessControlMaxAgeSec: 31536000, includeSubdomains: false, preload: false, override: true }
  }
} });
const distribution = new cf.CfnDistribution(stack, 'Distribution', { distributionConfig: {
  enabled: true, defaultRootObject: 'index.html', httpVersion: 'http2and3', ipv6Enabled: true, priceClass: 'PriceClass_100',
  aliases: Token.asList(Fn.conditionIf(hasDomain.logicalId, [domain.valueAsString], Aws.NO_VALUE)),
  viewerCertificate: Fn.conditionIf(hasDomain.logicalId,
    { AcmCertificateArn: certificate.valueAsString, SslSupportMethod: 'sni-only', MinimumProtocolVersion: 'TLSv1.2_2021' },
    { CloudFrontDefaultCertificate: true }),
  origins: [{ id: 'site', domainName: bucket.attrRegionalDomainName, originAccessControlId: oac.ref, s3OriginConfig: { originAccessIdentity: '' } }],
  defaultCacheBehavior: { targetOriginId: 'site', viewerProtocolPolicy: 'redirect-to-https', allowedMethods: ['GET','HEAD','OPTIONS'], cachedMethods: ['GET','HEAD'], compress: true, cachePolicyId: cache.ref, responseHeadersPolicyId: headers.ref }
} });
distribution.cfnOptions.metadata = { 'cfn-lint': { config: { ignore_checks: ['W1030'] } } };
new s3.CfnBucketPolicy(stack, 'SiteBucketPolicy', { bucket: bucket.ref, policyDocument: {
  Version: '2012-10-17', Statement: [
    { Effect: 'Allow', Principal: { Service: 'cloudfront.amazonaws.com' }, Action: 's3:GetObject', Resource: `${bucket.attrArn}/*`, Condition: { StringEquals: { 'AWS:SourceArn': `arn:${Aws.PARTITION}:cloudfront::${Aws.ACCOUNT_ID}:distribution/${distribution.ref}` } } },
    { Effect: 'Deny', Principal: '*', Action: 's3:*', Resource: [bucket.attrArn, `${bucket.attrArn}/*`], Condition: { Bool: { 'aws:SecureTransport': 'false' } } }
  ]
} });
const record = new dns.CfnRecordSet(stack, 'DomainRecord', { hostedZoneId: zone.valueAsString, name: domain.valueAsString, type: 'A', aliasTarget: { dnsName: distribution.attrDomainName, hostedZoneId: 'Z2FDTNDATAQYW2' } });
record.cfnOptions.condition = hasDns;
new CfnOutput(stack, 'BucketName', { value: bucket.ref });
new CfnOutput(stack, 'DistributionId', { value: distribution.ref });
new CfnOutput(stack, 'SiteUrl', { value: Fn.conditionIf(hasDomain.logicalId, `https://${domain.valueAsString}`, `https://${distribution.attrDomainName}`).toString() });
app.synth();
