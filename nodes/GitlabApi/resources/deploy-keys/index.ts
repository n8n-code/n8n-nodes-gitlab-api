import type { INodeProperties } from 'n8n-workflow';

export const deployKeysDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Deploy Keys"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Deploy Keys",
					"value": "Get v3 Deploy Keys",
					"action": "Get v3 Deploy Keys",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/deploy_keys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/deploy_keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Deploy Keys"
					],
					"operation": [
						"Get v3 Deploy Keys"
					]
				}
			}
		},
];
