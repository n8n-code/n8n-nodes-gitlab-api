import type { INodeProperties } from 'n8n-workflow';

export const gitignoresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Gitignores"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Gitignores",
					"value": "Get v3 Gitignores",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.8. This endpoint is deprecated and will be removed in GitLab 9.0.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/gitignores"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/gitignores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gitignores"
					],
					"operation": [
						"Get v3 Gitignores"
					]
				}
			}
		},
];
