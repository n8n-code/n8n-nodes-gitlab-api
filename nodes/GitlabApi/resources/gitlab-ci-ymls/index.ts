import type { INodeProperties } from 'n8n-workflow';

export const gitlabCiYmlsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Gitlab Ci Ymls"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Gitlab Ci Ymls",
					"value": "Get v3 Gitlab Ci Ymls",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.9. This endpoint is deprecated and will be removed in GitLab 9.0.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/gitlab_ci_ymls"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/gitlab_ci_ymls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gitlab Ci Ymls"
					],
					"operation": [
						"Get v3 Gitlab Ci Ymls"
					]
				}
			}
		},
];
