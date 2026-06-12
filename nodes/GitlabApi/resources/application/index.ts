import type { INodeProperties } from 'n8n-workflow';

export const applicationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Application Settings",
					"value": "Get v3 Application Settings",
					"action": "Get the current application settings",
					"description": "Get the current application settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/application/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/application/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Get v3 Application Settings"
					]
				}
			}
		},
];
