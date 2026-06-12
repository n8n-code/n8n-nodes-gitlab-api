import type { INodeProperties } from 'n8n-workflow';

export const userDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 User",
					"value": "Get v3 User",
					"action": "Get the currently authenticated user",
					"description": "Get the currently authenticated user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/user"
						}
					}
				},
				{
					"name": "Get v3 User Emails",
					"value": "Get v3 User Emails",
					"action": "Get the currently authenticated user's email addresses",
					"description": "Get the currently authenticated user's email addresses",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/user/emails"
						}
					}
				},
				{
					"name": "Get v3 User Keys",
					"value": "Get v3 User Keys",
					"action": "Get the currently authenticated user's SSH keys",
					"description": "Get the currently authenticated user's SSH keys",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/user/keys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/user",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Get v3 User"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/user/emails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Get v3 User Emails"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/user/keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Get v3 User Keys"
					]
				}
			}
		},
];
