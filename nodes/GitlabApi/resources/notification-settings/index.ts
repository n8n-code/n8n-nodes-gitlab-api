import type { INodeProperties } from 'n8n-workflow';

export const notificationSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Settings"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Notification Settings",
					"value": "Get v3 Notification Settings",
					"action": "Get global notification level settings and email, defaults to Participate",
					"description": "This feature was introduced in GitLab 8.12",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/notification_settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/notification_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Settings"
					],
					"operation": [
						"Get v3 Notification Settings"
					]
				}
			}
		},
];
