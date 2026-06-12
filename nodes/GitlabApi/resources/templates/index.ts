import type { INodeProperties } from 'n8n-workflow';

export const templatesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Templates Dockerfiles",
					"value": "Get v3 Templates Dockerfiles",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.15.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/templates/dockerfiles"
						}
					}
				},
				{
					"name": "Get v3 Templates Gitignores",
					"value": "Get v3 Templates Gitignores",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.8.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/templates/gitignores"
						}
					}
				},
				{
					"name": "Get v3 Templates Gitlab Ci Ymls",
					"value": "Get v3 Templates Gitlab Ci Ymls",
					"action": "Get the list of the available template",
					"description": "This feature was introduced in GitLab 8.9.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/templates/gitlab_ci_ymls"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/templates/dockerfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get v3 Templates Dockerfiles"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/templates/gitignores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get v3 Templates Gitignores"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/templates/gitlab_ci_ymls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get v3 Templates Gitlab Ci Ymls"
					]
				}
			}
		},
];
