import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { internalDescription } from './resources/internal';
import { notificationSettingsDescription } from './resources/notification-settings';
import { hooksDescription } from './resources/hooks';
import { todosDescription } from './resources/todos';
import { userDescription } from './resources/user';
import { deployKeysDescription } from './resources/deploy-keys';
import { applicationDescription } from './resources/application';
import { sidekiqDescription } from './resources/sidekiq';
import { templatesDescription } from './resources/templates';
import { gitignoresDescription } from './resources/gitignores';
import { gitlabCiYmlsDescription } from './resources/gitlab-ci-ymls';
import { dockerfilesDescription } from './resources/dockerfiles';
import { versionDescription } from './resources/version';

export class GitlabApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'GitLab API',
                name: 'N8nDevGitlabApi',
                icon: { light: 'file:./gitlab-api.png', dark: 'file:./gitlab-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Developer platform for modern applications.',
                defaults: { name: 'GitLab API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevGitlabApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Internal",
					"value": "Internal",
					"description": "Operations about internals"
				},
				{
					"name": "Notification Settings",
					"value": "Notification Settings",
					"description": "Operations about notification_settings"
				},
				{
					"name": "Hooks",
					"value": "Hooks",
					"description": "Operations about hooks"
				},
				{
					"name": "Todos",
					"value": "Todos",
					"description": "Operations about todos"
				},
				{
					"name": "User",
					"value": "User",
					"description": "Operations about users"
				},
				{
					"name": "Deploy Keys",
					"value": "Deploy Keys",
					"description": "Operations about deploy_keys"
				},
				{
					"name": "Application",
					"value": "Application",
					"description": "Operations about applications"
				},
				{
					"name": "Sidekiq",
					"value": "Sidekiq",
					"description": "Operations about sidekiqs"
				},
				{
					"name": "Templates",
					"value": "Templates",
					"description": "Operations about templates"
				},
				{
					"name": "Gitignores",
					"value": "Gitignores",
					"description": "Operations about gitignores"
				},
				{
					"name": "Gitlab Ci Ymls",
					"value": "Gitlab Ci Ymls",
					"description": "Operations about gitlab_ci_ymls"
				},
				{
					"name": "Dockerfiles",
					"value": "Dockerfiles",
					"description": "Operations about dockerfiles"
				},
				{
					"name": "Version",
					"value": "Version",
					"description": "Operations about versions"
				}
			],
			"default": ""
		},
		...internalDescription,
		...notificationSettingsDescription,
		...hooksDescription,
		...todosDescription,
		...userDescription,
		...deployKeysDescription,
		...applicationDescription,
		...sidekiqDescription,
		...templatesDescription,
		...gitignoresDescription,
		...gitlabCiYmlsDescription,
		...dockerfilesDescription,
		...versionDescription
                ],
        };
}
