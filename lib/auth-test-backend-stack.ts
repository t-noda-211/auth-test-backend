import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import { ApiGateway } from "./apigateway";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class AuthTestBackendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    new ApiGateway(this, "ApiGateway");
  }
}
