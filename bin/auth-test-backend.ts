#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import { AuthTestBackendStack } from "../lib/auth-test-backend-stack";

const app = new cdk.App();
new AuthTestBackendStack(app, "AuthTestBackendStack", {});
