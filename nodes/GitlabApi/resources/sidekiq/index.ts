import type { INodeProperties } from 'n8n-workflow';

export const sidekiqDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sidekiq"
					]
				}
			},
			"options": [
				{
					"name": "Get v3 Sidekiq Compound Metrics",
					"value": "Get v3 Sidekiq Compound Metrics",
					"action": "Get the Sidekiq Compound metrics. Includes queue, process, and job statistics",
					"description": "Get the Sidekiq Compound metrics. Includes queue, process, and job statistics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/sidekiq/compound_metrics"
						}
					}
				},
				{
					"name": "Get v3 Sidekiq Job Stats",
					"value": "Get v3 Sidekiq Job Stats",
					"action": "Get the Sidekiq job statistics",
					"description": "Get the Sidekiq job statistics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/sidekiq/job_stats"
						}
					}
				},
				{
					"name": "Get v3 Sidekiq Process Metrics",
					"value": "Get v3 Sidekiq Process Metrics",
					"action": "Get the Sidekiq process metrics",
					"description": "Get the Sidekiq process metrics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/sidekiq/process_metrics"
						}
					}
				},
				{
					"name": "Get v3 Sidekiq Queue Metrics",
					"value": "Get v3 Sidekiq Queue Metrics",
					"action": "Get the Sidekiq queue metrics",
					"description": "Get the Sidekiq queue metrics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/sidekiq/queue_metrics"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/sidekiq/compound_metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sidekiq"
					],
					"operation": [
						"Get v3 Sidekiq Compound Metrics"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/sidekiq/job_stats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sidekiq"
					],
					"operation": [
						"Get v3 Sidekiq Job Stats"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/sidekiq/process_metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sidekiq"
					],
					"operation": [
						"Get v3 Sidekiq Process Metrics"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/sidekiq/queue_metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sidekiq"
					],
					"operation": [
						"Get v3 Sidekiq Queue Metrics"
					]
				}
			}
		},
];
