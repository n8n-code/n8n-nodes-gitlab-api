import type { INodeProperties } from 'n8n-workflow';

export const internalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					]
				}
			},
			"options": [
				{
					"name": "Post v3 Internal Allowed",
					"value": "Post v3 Internal Allowed",
					"action": "Post v3 Internal Allowed",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v3/internal/allowed"
						}
					}
				},
				{
					"name": "Get v3 Internal Broadcast Message",
					"value": "Get v3 Internal Broadcast Message",
					"action": "Get v3 Internal Broadcast Message",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/internal/broadcast_message"
						}
					}
				},
				{
					"name": "Get v3 Internal Check",
					"value": "Get v3 Internal Check",
					"action": "Get v3 Internal Check",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/internal/check"
						}
					}
				},
				{
					"name": "Get v3 Internal Discover",
					"value": "Get v3 Internal Discover",
					"action": "Get v3 Internal Discover",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/internal/discover"
						}
					}
				},
				{
					"name": "Post v3 Internal Lfs Authenticate",
					"value": "Post v3 Internal Lfs Authenticate",
					"action": "Post v3 Internal Lfs Authenticate",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v3/internal/lfs_authenticate"
						}
					}
				},
				{
					"name": "Get v3 Internal Merge Request Urls",
					"value": "Get v3 Internal Merge Request Urls",
					"action": "Get v3 Internal Merge Request Urls",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/internal/merge_request_urls"
						}
					}
				},
				{
					"name": "Post v3 Internal Two Factor Recovery Codes",
					"value": "Post v3 Internal Two Factor Recovery Codes",
					"action": "Post v3 Internal Two Factor Recovery Codes",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v3/internal/two_factor_recovery_codes"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v3/internal/allowed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Post v3 Internal Allowed"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/internal/broadcast_message",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Get v3 Internal Broadcast Message"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/internal/check",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Get v3 Internal Check"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/internal/discover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Get v3 Internal Discover"
					]
				}
			}
		},
		{
			"displayName": "POST /v3/internal/lfs_authenticate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Post v3 Internal Lfs Authenticate"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/internal/merge_request_urls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Get v3 Internal Merge Request Urls"
					]
				}
			}
		},
		{
			"displayName": "POST /v3/internal/two_factor_recovery_codes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Internal"
					],
					"operation": [
						"Post v3 Internal Two Factor Recovery Codes"
					]
				}
			}
		},
];
