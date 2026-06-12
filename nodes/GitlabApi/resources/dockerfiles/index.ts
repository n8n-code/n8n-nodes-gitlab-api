import type { INodeProperties } from 'n8n-workflow';

export const dockerfilesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dockerfiles"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Dockerfiles",
					"value": "Get v3 Dockerfiles",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.15. This endpoint is deprecated and will be removed in GitLab 9.0.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/dockerfiles"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/dockerfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dockerfiles"
					],
					"operation": [
						"Get v3 Dockerfiles"
					]
				}
			}
		},
];
