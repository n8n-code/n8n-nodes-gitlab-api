import type { INodeProperties } from 'n8n-workflow';

export const hooksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Hooks",
					"value": "Get v3 Hooks",
					"action": "Get the list of system hooks",
					"description": "Get the list of system hooks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/hooks"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/hooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Get v3 Hooks"
					]
				}
			}
		},
];
