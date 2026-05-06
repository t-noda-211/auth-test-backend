import * as apigateway from "aws-cdk-lib/aws-apigateway";
import { Construct } from "constructs";

export class ApiGateway extends Construct {
  readonly api: apigateway.RestApi;

  constructor(scope: Construct, id: string) {
    super(scope, id);

    const api = new apigateway.RestApi(this, "Api", {
      restApiName: "AuthTestApi",
    });

    const integration = new apigateway.MockIntegration({
      requestTemplates: {
        "application/json": JSON.stringify({ statusCode: 200 }),
      },
      integrationResponses: [
        {
          statusCode: "200",
        },
      ],
    });

    const itemsResource = api.root.addResource("items");
    itemsResource.addMethod("GET", integration, {
      methodResponses: [{ statusCode: "200" }],
    });
  }
}
