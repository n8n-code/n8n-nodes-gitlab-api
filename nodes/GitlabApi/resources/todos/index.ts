import type { INodeProperties } from 'n8n-workflow';

export const todosDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Todos"
					]
				}
			},
			"options": [
				{
					"name": "Delete v3 Todos",
					"value": "Delete v3 Todos",
					"action": "Mark all todos as done",
					"description": "Mark all todos as done",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v3/todos"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v3/todos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Todos"
					],
					"operation": [
						"Delete v3 Todos"
					]
				}
			}
		},
];
