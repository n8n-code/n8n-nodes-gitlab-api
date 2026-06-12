import type { INodeProperties } from 'n8n-workflow';

export const versionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Version"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Version",
					"value": "Get v3 Version",
					"action": "Get the version information of the GitLab instance.",
					"description": "This feature was introduced in GitLab 8.13.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/version"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Version"
					],
					"operation": [
						"Get v3 Version"
					]
				}
			}
		},
];
