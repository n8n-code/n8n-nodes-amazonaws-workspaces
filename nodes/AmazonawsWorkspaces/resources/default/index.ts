import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Connection Alias",
					"value": "Associate Connection Alias",
					"action": "Associate Connection Alias",
					"description": "<p>Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html\"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias"
						}
					}
				},
				{
					"name": "Associate Ip Groups",
					"value": "Associate Ip Groups",
					"action": "Associate Ip Groups",
					"description": "Associates the specified IP access control group with the specified directory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.AssociateIpGroups"
						}
					}
				},
				{
					"name": "Authorize Ip Rules",
					"value": "Authorize Ip Rules",
					"action": "Authorize Ip Rules",
					"description": "<p>Adds one or more rules to the specified IP access control group.</p> <p>This action gives users permission to access their WorkSpaces from the CIDR address ranges specified in the rules.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.AuthorizeIpRules"
						}
					}
				},
				{
					"name": "Copy Workspace Image",
					"value": "Copy Workspace Image",
					"action": "Copy Workspace Image",
					"description": "<p>Copies the specified image from the specified Region to the current Region. For more information about copying images, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/copy-custom-image.html\"> Copy a Custom WorkSpaces Image</a>.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <important> <p>Before copying a shared image, be sure to verify that it has been shared from the correct Amazon Web Services account. To determine if an image has been shared and to see the ID of the Amazon Web Services account that owns an image, use the <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html\">DescribeWorkSpaceImages</a> and <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImagePermissions.html\">DescribeWorkspaceImagePermissions</a> API operations. </p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage"
						}
					}
				},
				{
					"name": "Create Connect Client Add In",
					"value": "Create Connect Client Add In",
					"action": "Create Connect Client Add In",
					"description": "<p>Creates a client-add-in for Amazon Connect within a directory. You can create only one Amazon Connect client add-in within a directory.</p> <p>This client add-in allows WorkSpaces users to seamlessly connect to Amazon Connect.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn"
						}
					}
				},
				{
					"name": "Create Connection Alias",
					"value": "Create Connection Alias",
					"action": "Create Connection Alias",
					"description": "Creates the specified connection alias for use with cross-Region redirection. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateConnectionAlias"
						}
					}
				},
				{
					"name": "Create Ip Group",
					"value": "Create Ip Group",
					"action": "Create Ip Group",
					"description": "<p>Creates an IP access control group.</p> <p>An IP access control group provides you with the ability to control the IP addresses from which users are allowed to access their WorkSpaces. To specify the CIDR address ranges, add rules to your IP access control group and then associate the group with your directory. You can add rules when you create the group or at any time using <a>AuthorizeIpRules</a>.</p> <p>There is a default IP access control group associated with your directory. If you don't associate an IP access control group with your directory, the default group is used. The default group includes a default rule that allows users to access their WorkSpaces from anywhere. You cannot modify the default IP access control group for your directory.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateIpGroup"
						}
					}
				},
				{
					"name": "Create Standby Workspaces",
					"value": "Create Standby Workspaces",
					"action": "Create Standby Workspaces",
					"description": "Creates a standby WorkSpace in a secondary Region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces"
						}
					}
				},
				{
					"name": "Create Tags",
					"value": "Create Tags",
					"action": "Create Tags",
					"description": "Creates the specified tags for the specified WorkSpaces resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateTags"
						}
					}
				},
				{
					"name": "Create Updated Workspace Image",
					"value": "Create Updated Workspace Image",
					"action": "Create Updated Workspace Image",
					"description": "<p>Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components.</p> <p>To determine which WorkSpace images need to be updated with the latest Amazon WorkSpaces requirements, use <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html\"> DescribeWorkspaceImages</a>.</p> <note> <ul> <li> <p>Only Windows 10, Windows Server 2016, and Windows Server 2019 WorkSpace images can be programmatically updated at this time.</p> </li> <li> <p>Microsoft Windows updates and other application updates are not included in the update process.</p> </li> <li> <p>The source WorkSpace image is not deleted. You can delete the source image after you've verified your new updated image and created a new bundle. </p> </li> </ul> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage"
						}
					}
				},
				{
					"name": "Create Workspace Bundle",
					"value": "Create Workspace Bundle",
					"action": "Create Workspace Bundle",
					"description": "Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/create-custom-bundle.html\"> Create a Custom WorkSpaces Image and Bundle</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle"
						}
					}
				},
				{
					"name": "Create Workspace Image",
					"value": "Create Workspace Image",
					"action": "Create Workspace Image",
					"description": "Creates a new WorkSpace image from an existing WorkSpace.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage"
						}
					}
				},
				{
					"name": "Create Workspaces",
					"value": "Create Workspaces",
					"action": "Create Workspaces",
					"description": "<p>Creates one or more WorkSpaces.</p> <p>This operation is asynchronous and returns before the WorkSpaces are created.</p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href=\"http://aws.amazon.com/workspaces/core/\">Amazon WorkSpaces Core</a>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.CreateWorkspaces"
						}
					}
				},
				{
					"name": "Delete Client Branding",
					"value": "Delete Client Branding",
					"action": "Delete Client Branding",
					"description": "<p>Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you delete your customized client branding, your login portal reverts to the default client branding.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteClientBranding"
						}
					}
				},
				{
					"name": "Delete Connect Client Add In",
					"value": "Delete Connect Client Add In",
					"action": "Delete Connect Client Add In",
					"description": "Deletes a client-add-in for Amazon Connect that is configured within a directory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn"
						}
					}
				},
				{
					"name": "Delete Connection Alias",
					"value": "Delete Connection Alias",
					"action": "Delete Connection Alias",
					"description": "<p>Deletes the specified connection alias. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <important> <p> <b>If you will no longer be using a fully qualified domain name (FQDN) as the registration code for your WorkSpaces users, you must take certain precautions to prevent potential security issues.</b> For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html#cross-region-redirection-security-considerations\"> Security Considerations if You Stop Using Cross-Region Redirection</a>.</p> </important> <note> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias"
						}
					}
				},
				{
					"name": "Delete Ip Group",
					"value": "Delete Ip Group",
					"action": "Delete Ip Group",
					"description": "<p>Deletes the specified IP access control group.</p> <p>You cannot delete an IP access control group that is associated with a directory.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteIpGroup"
						}
					}
				},
				{
					"name": "Delete Tags",
					"value": "Delete Tags",
					"action": "Delete Tags",
					"description": "Deletes the specified tags from the specified WorkSpaces resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteTags"
						}
					}
				},
				{
					"name": "Delete Workspace Bundle",
					"value": "Delete Workspace Bundle",
					"action": "Delete Workspace Bundle",
					"description": "Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/delete_bundle.html\"> Delete a Custom WorkSpaces Bundle or Image</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle"
						}
					}
				},
				{
					"name": "Delete Workspace Image",
					"value": "Delete Workspace Image",
					"action": "Delete Workspace Image",
					"description": "Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage"
						}
					}
				},
				{
					"name": "Deregister Workspace Directory",
					"value": "Deregister Workspace Directory",
					"action": "Deregister Workspace Directory",
					"description": "<p>Deregisters the specified directory. This operation is asynchronous and returns before the WorkSpace directory is deregistered. If any WorkSpaces are registered to this directory, you must remove them before you can deregister the directory.</p> <note> <p>Simple AD and AD Connector are made available to you free of charge to use with WorkSpaces. If there are no WorkSpaces being used with your Simple AD or AD Connector directory for 30 consecutive days, this directory will be automatically deregistered for use with Amazon WorkSpaces, and you will be charged for this directory as per the <a href=\"http://aws.amazon.com/directoryservice/pricing/\">Directory Service pricing terms</a>.</p> <p>To delete empty directories, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/delete-workspaces-directory.html\"> Delete the Directory for Your WorkSpaces</a>. If you delete your Simple AD or AD Connector directory, you can always create a new one when you want to start using WorkSpaces again.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory"
						}
					}
				},
				{
					"name": "Describe Account",
					"value": "Describe Account",
					"action": "Describe Account",
					"description": "Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeAccount"
						}
					}
				},
				{
					"name": "Describe Account Modifications",
					"value": "Describe Account Modifications",
					"action": "Describe Account Modifications",
					"description": "Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeAccountModifications"
						}
					}
				},
				{
					"name": "Describe Client Branding",
					"value": "Describe Client Branding",
					"action": "Describe Client Branding",
					"description": "<p>Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <note> <p>Only device types that have branding information configured will be shown in the response.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeClientBranding"
						}
					}
				},
				{
					"name": "Describe Client Properties",
					"value": "Describe Client Properties",
					"action": "Describe Client Properties",
					"description": "Retrieves a list that describes one or more specified Amazon WorkSpaces clients.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeClientProperties"
						}
					}
				},
				{
					"name": "Describe Connect Client Add Ins",
					"value": "Describe Connect Client Add Ins",
					"action": "Describe Connect Client Add Ins",
					"description": "Retrieves a list of Amazon Connect client add-ins that have been created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns"
						}
					}
				},
				{
					"name": "Describe Connection Alias Permissions",
					"value": "Describe Connection Alias Permissions",
					"action": "Describe Connection Alias Permissions",
					"description": "Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions"
						}
					}
				},
				{
					"name": "Describe Connection Aliases",
					"value": "Describe Connection Aliases",
					"action": "Describe Connection Aliases",
					"description": "Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases"
						}
					}
				},
				{
					"name": "Describe Ip Groups",
					"value": "Describe Ip Groups",
					"action": "Describe Ip Groups",
					"description": "Describes one or more of your IP access control groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeIpGroups"
						}
					}
				},
				{
					"name": "Describe Tags",
					"value": "Describe Tags",
					"action": "Describe Tags",
					"description": "Describes the specified tags for the specified WorkSpaces resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeTags"
						}
					}
				},
				{
					"name": "Describe Workspace Bundles",
					"value": "Describe Workspace Bundles",
					"action": "Describe Workspace Bundles",
					"description": "<p>Retrieves a list that describes the available WorkSpace bundles.</p> <p>You can filter the results using either bundle ID or owner, but not both.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles"
						}
					}
				},
				{
					"name": "Describe Workspace Directories",
					"value": "Describe Workspace Directories",
					"action": "Describe Workspace Directories",
					"description": "Describes the available directories that are registered with Amazon WorkSpaces.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories"
						}
					}
				},
				{
					"name": "Describe Workspace Image Permissions",
					"value": "Describe Workspace Image Permissions",
					"action": "Describe Workspace Image Permissions",
					"description": "Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions"
						}
					}
				},
				{
					"name": "Describe Workspace Images",
					"value": "Describe Workspace Images",
					"action": "Describe Workspace Images",
					"description": "Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages"
						}
					}
				},
				{
					"name": "Describe Workspace Snapshots",
					"value": "Describe Workspace Snapshots",
					"action": "Describe Workspace Snapshots",
					"description": "Describes the snapshots for the specified WorkSpace.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots"
						}
					}
				},
				{
					"name": "Describe Workspaces",
					"value": "Describe Workspaces",
					"action": "Describe Workspaces",
					"description": "<p>Describes the specified WorkSpaces.</p> <p>You can filter the results by using the bundle identifier, directory identifier, or owner, but you can specify only one filter at a time.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspaces"
						}
					}
				},
				{
					"name": "Describe Workspaces Connection Status",
					"value": "Describe Workspaces Connection Status",
					"action": "Describe Workspaces Connection Status",
					"description": "Describes the connection status of the specified WorkSpaces.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus"
						}
					}
				},
				{
					"name": "Disassociate Connection Alias",
					"value": "Disassociate Connection Alias",
					"action": "Disassociate Connection Alias",
					"description": "<p>Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html\"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias"
						}
					}
				},
				{
					"name": "Disassociate Ip Groups",
					"value": "Disassociate Ip Groups",
					"action": "Disassociate Ip Groups",
					"description": "Disassociates the specified IP access control group from the specified directory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.DisassociateIpGroups"
						}
					}
				},
				{
					"name": "Import Client Branding",
					"value": "Import Client Branding",
					"action": "Import Client Branding",
					"description": "<p>Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you import client branding, the default branding experience for the specified platform type is replaced with the imported experience</p> <note> <ul> <li> <p>You must specify at least one platform type when importing client branding.</p> </li> <li> <p>You can import up to 6 MB of data with each request. If your request exceeds this limit, you can import client branding for different platform types using separate requests.</p> </li> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify only one parameter for each platform type, but not both.</p> </li> <li> <p>Imported data can take up to a minute to appear in the WorkSpaces client.</p> </li> </ul> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ImportClientBranding"
						}
					}
				},
				{
					"name": "Import Workspace Image",
					"value": "Import Workspace Image",
					"action": "Import Workspace Image",
					"description": "Imports the specified Windows 10 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html\"> Bring Your Own Windows Desktop Licenses</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage"
						}
					}
				},
				{
					"name": "List Available Management Cidr Ranges",
					"value": "List Available Management Cidr Ranges",
					"action": "List Available Management Cidr Ranges",
					"description": "<p>Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). </p> <p>This operation can be run only by Amazon Web Services accounts that are enabled for BYOL. If your account isn't enabled for BYOL, you'll receive an <code>AccessDeniedException</code> error.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges"
						}
					}
				},
				{
					"name": "Migrate Workspace",
					"value": "Migrate Workspace",
					"action": "Migrate Workspace",
					"description": "<p>Migrates a WorkSpace from one operating system or bundle type to another, while retaining the data on the user volume.</p> <p>The migration process recreates the WorkSpace by using a new root volume from the target bundle image and the user volume from the last available snapshot of the original WorkSpace. During migration, the original <code>D:\\Users\\%USERNAME%</code> user profile folder is renamed to <code>D:\\Users\\%USERNAME%MMddyyTHHmmss%.NotMigrated</code>. A new <code>D:\\Users\\%USERNAME%\\</code> folder is generated by the new OS. Certain files in the old user profile are moved to the new user profile.</p> <p>For available migration scenarios, details about what happens during migration, and best practices, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/migrate-workspaces.html\">Migrate a WorkSpace</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.MigrateWorkspace"
						}
					}
				},
				{
					"name": "Modify Account",
					"value": "Modify Account",
					"action": "Modify Account",
					"description": "Modifies the configuration of Bring Your Own License (BYOL) for the specified account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyAccount"
						}
					}
				},
				{
					"name": "Modify Certificate Based Auth Properties",
					"value": "Modify Certificate Based Auth Properties",
					"action": "Modify Certificate Based Auth Properties",
					"description": "Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties"
						}
					}
				},
				{
					"name": "Modify Client Properties",
					"value": "Modify Client Properties",
					"action": "Modify Client Properties",
					"description": "Modifies the properties of the specified Amazon WorkSpaces clients.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyClientProperties"
						}
					}
				},
				{
					"name": "Modify Saml Properties",
					"value": "Modify Saml Properties",
					"action": "Modify Saml Properties",
					"description": "Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifySamlProperties"
						}
					}
				},
				{
					"name": "Modify Selfservice Permissions",
					"value": "Modify Selfservice Permissions",
					"action": "Modify Selfservice Permissions",
					"description": "Modifies the self-service WorkSpace management capabilities for your users. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html\">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions"
						}
					}
				},
				{
					"name": "Modify Workspace Access Properties",
					"value": "Modify Workspace Access Properties",
					"action": "Modify Workspace Access Properties",
					"description": "Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html#control-device-access\"> Control Device Access</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties"
						}
					}
				},
				{
					"name": "Modify Workspace Creation Properties",
					"value": "Modify Workspace Creation Properties",
					"action": "Modify Workspace Creation Properties",
					"description": "Modify the default properties used to create WorkSpaces.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties"
						}
					}
				},
				{
					"name": "Modify Workspace Properties",
					"value": "Modify Workspace Properties",
					"action": "Modify Workspace Properties",
					"description": "<p>Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html\"> Modify a WorkSpace</a>. </p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href=\"http://aws.amazon.com/workspaces/core/\">Amazon WorkSpaces Core</a>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties"
						}
					}
				},
				{
					"name": "Modify Workspace State",
					"value": "Modify Workspace State",
					"action": "Modify Workspace State",
					"description": "<p>Sets the state of the specified WorkSpace.</p> <p>To maintain a WorkSpace without being interrupted, set the WorkSpace state to <code>ADMIN_MAINTENANCE</code>. WorkSpaces in this state do not respond to requests to reboot, stop, start, rebuild, or restore. An AutoStop WorkSpace in this state is not stopped. Users cannot log into a WorkSpace in the <code>ADMIN_MAINTENANCE</code> state.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState"
						}
					}
				},
				{
					"name": "Reboot Workspaces",
					"value": "Reboot Workspaces",
					"action": "Reboot Workspaces",
					"description": "<p>Reboots the specified WorkSpaces.</p> <p>You cannot reboot a WorkSpace unless its state is <code>AVAILABLE</code> or <code>UNHEALTHY</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have rebooted.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.RebootWorkspaces"
						}
					}
				},
				{
					"name": "Rebuild Workspaces",
					"value": "Rebuild Workspaces",
					"action": "Rebuild Workspaces",
					"description": "<p>Rebuilds the specified WorkSpace.</p> <p>You cannot rebuild a WorkSpace unless its state is <code>AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, <code>STOPPED</code>, or <code>REBOOTING</code>.</p> <p>Rebuilding a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/reset-workspace.html\">Rebuild a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely rebuilt.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.RebuildWorkspaces"
						}
					}
				},
				{
					"name": "Register Workspace Directory",
					"value": "Register Workspace Directory",
					"action": "Register Workspace Directory",
					"description": "Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-access-control.html#create-default-role\"> Creating the workspaces_DefaultRole Role</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory"
						}
					}
				},
				{
					"name": "Restore Workspace",
					"value": "Restore Workspace",
					"action": "Restore Workspace",
					"description": "<p>Restores the specified WorkSpace to its last known healthy state.</p> <p>You cannot restore a WorkSpace unless its state is <code> AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, or <code>STOPPED</code>.</p> <p>Restoring a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/restore-workspace.html\">Restore a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpace is completely restored.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.RestoreWorkspace"
						}
					}
				},
				{
					"name": "Revoke Ip Rules",
					"value": "Revoke Ip Rules",
					"action": "Revoke Ip Rules",
					"description": "Removes one or more rules from the specified IP access control group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.RevokeIpRules"
						}
					}
				},
				{
					"name": "Start Workspaces",
					"value": "Start Workspaces",
					"action": "Start Workspaces",
					"description": "<p>Starts the specified WorkSpaces.</p> <p>You cannot start a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>STOPPED</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.StartWorkspaces"
						}
					}
				},
				{
					"name": "Stop Workspaces",
					"value": "Stop Workspaces",
					"action": "Stop Workspaces",
					"description": "<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.StopWorkspaces"
						}
					}
				},
				{
					"name": "Terminate Workspaces",
					"value": "Terminate Workspaces",
					"action": "Terminate Workspaces",
					"description": "<p>Terminates the specified WorkSpaces.</p> <important> <p>Terminating a WorkSpace is a permanent action and cannot be undone. The user's data is destroyed. If you need to archive any user data, contact Amazon Web Services Support before terminating the WorkSpace.</p> </important> <p>You can terminate a WorkSpace that is in any state except <code>SUSPENDED</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely terminated. After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html\"> DescribeWorkSpaces</a>. If the WorkSpace ID isn't returned, then the WorkSpace has been successfully terminated.</p> <note> <p>Simple AD and AD Connector are made available to you free of charge to use with WorkSpaces. If there are no WorkSpaces being used with your Simple AD or AD Connector directory for 30 consecutive days, this directory will be automatically deregistered for use with Amazon WorkSpaces, and you will be charged for this directory as per the <a href=\"http://aws.amazon.com/directoryservice/pricing/\">Directory Service pricing terms</a>.</p> <p>To delete empty directories, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/delete-workspaces-directory.html\"> Delete the Directory for Your WorkSpaces</a>. If you delete your Simple AD or AD Connector directory, you can always create a new one when you want to start using WorkSpaces again.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.TerminateWorkspaces"
						}
					}
				},
				{
					"name": "Update Connect Client Add In",
					"value": "Update Connect Client Add In",
					"action": "Update Connect Client Add In",
					"description": "Updates a Amazon Connect client add-in. Use this action to update the name and endpoint URL of a Amazon Connect client add-in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn"
						}
					}
				},
				{
					"name": "Update Connection Alias Permission",
					"value": "Update Connection Alias Permission",
					"action": "Update Connection Alias Permission",
					"description": "<p>Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html\"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Before performing this operation, call <a href=\"https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html\"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </li> <li> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </li> </ul> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission"
						}
					}
				},
				{
					"name": "Update Rules Of Ip Group",
					"value": "Update Rules Of Ip Group",
					"action": "Update Rules Of Ip Group",
					"description": "Replaces the current rules of the specified IP access control group with the specified rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup"
						}
					}
				},
				{
					"name": "Update Workspace Bundle",
					"value": "Update Workspace Bundle",
					"action": "Update Workspace Bundle",
					"description": "<p>Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-custom-bundle.html\"> Update a Custom WorkSpaces Bundle</a>.</p> <important> <p>Existing WorkSpaces aren't automatically updated when you update the bundle that they're based on. To update existing WorkSpaces that are based on a bundle that you've updated, you must either rebuild the WorkSpaces or delete and recreate them.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle"
						}
					}
				},
				{
					"name": "Update Workspace Image Permission",
					"value": "Update Workspace Image Permission",
					"action": "Update Workspace Image Permission",
					"description": "<p>Shares or unshares an image with one account in the same Amazon Web Services Region by specifying whether that account has permission to copy the image. If the copy image permission is granted, the image is shared with that account. If the copy image permission is revoked, the image is unshared with the account.</p> <p>After an image has been shared, the recipient account can copy the image to other Regions as needed.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <p>For more information about sharing images, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html\"> Share or Unshare a Custom WorkSpaces Image</a>.</p> <note> <ul> <li> <p>To delete an image that has been shared, you must unshare the image before you delete it.</p> </li> <li> <p>Sharing Bring Your Own License (BYOL) images across Amazon Web Services accounts isn't supported at this time in Amazon Web Services GovCloud (US). To share BYOL images across accounts in Amazon Web Services GovCloud (US), contact Amazon Web Services Support.</p> </li> </ul> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.AssociateConnectionAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.AssociateConnectionAlias",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Associate Connection Alias",
					"value": "WorkspacesService.AssociateConnectionAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Connection Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The identifier of the connection alias.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Connection Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory to associate the connection alias with.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.AssociateIpGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.AssociateIpGroups",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Associate Ip Groups",
					"value": "WorkspacesService.AssociateIpGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Ip Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Ip Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Ids",
			"name": "GroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of one or more IP access control groups.",
			"routing": {
				"send": {
					"property": "GroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.AuthorizeIpRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.AuthorizeIpRules",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Authorize Ip Rules",
					"value": "WorkspacesService.AuthorizeIpRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Ip Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the group.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Ip Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Rules",
			"name": "UserRules",
			"type": "json",
			"default": "[\n  {\n    \"ruleDesc\": {}\n  }\n]",
			"description": "The rules to add to the group.",
			"routing": {
				"send": {
					"property": "UserRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CopyWorkspaceImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CopyWorkspaceImage",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Copy Workspace Image",
					"value": "WorkspacesService.CopyWorkspaceImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the image.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the image.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Image ID",
			"name": "SourceImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the source image.",
			"routing": {
				"send": {
					"property": "SourceImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Region",
			"name": "SourceRegion",
			"type": "string",
			"default": "",
			"description": "The identifier of the source Region.",
			"routing": {
				"send": {
					"property": "SourceRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags for the image.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateConnectClientAddIn",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Connect Client Add In",
					"value": "WorkspacesService.CreateConnectClientAddIn"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier for which to configure the client add-in.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the client add-in.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL",
			"name": "URL",
			"type": "string",
			"default": "",
			"description": "The endpoint URL of the Amazon Connect client add-in.",
			"routing": {
				"send": {
					"property": "URL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateConnectionAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateConnectionAlias",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Connection Alias",
					"value": "WorkspacesService.CreateConnectionAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection String",
			"name": "ConnectionString",
			"type": "string",
			"default": "",
			"description": "<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>",
			"routing": {
				"send": {
					"property": "ConnectionString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags to associate with the connection alias.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateIpGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateIpGroup",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Ip Group",
					"value": "WorkspacesService.CreateIpGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "Group Desc",
			"name": "GroupDesc",
			"type": "string",
			"default": "",
			"description": "The description of the group.",
			"routing": {
				"send": {
					"property": "GroupDesc",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "User Rules",
			"name": "UserRules",
			"type": "json",
			"default": "[\n  {\n    \"ruleDesc\": {}\n  }\n]",
			"description": "The rules to add to the group.",
			"routing": {
				"send": {
					"property": "UserRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags. Each WorkSpaces resource can have a maximum of 50 tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Ip Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Standby Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateStandbyWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Standby Workspaces",
					"value": "WorkspacesService.CreateStandbyWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Standby Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Primary Region",
			"name": "PrimaryRegion",
			"type": "string",
			"default": "",
			"description": "The Region of the primary WorkSpace.",
			"routing": {
				"send": {
					"property": "PrimaryRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Standby Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Standby Workspaces",
			"name": "StandbyWorkspaces",
			"type": "json",
			"default": "[\n  {\n    \"VolumeEncryptionKey\": {},\n    \"DirectoryId\": {},\n    \"Tags\": {}\n  }\n]",
			"description": "Information about the standby WorkSpace to be created.",
			"routing": {
				"send": {
					"property": "StandbyWorkspaces",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Standby Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Standby Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateTags",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Tags",
					"value": "WorkspacesService.CreateTags"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags. Each WorkSpaces resource can have a maximum of 50 tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateUpdatedWorkspaceImage",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Updated Workspace Image",
					"value": "WorkspacesService.CreateUpdatedWorkspaceImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the new updated WorkSpace image.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of whether updates for the WorkSpace image are available.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Image ID",
			"name": "SourceImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the source WorkSpace image.",
			"routing": {
				"send": {
					"property": "SourceImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Updated Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateWorkspaceBundle",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Workspace Bundle",
					"value": "WorkspacesService.CreateWorkspaceBundle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle Name",
			"name": "BundleName",
			"type": "string",
			"default": "",
			"description": "The name of the bundle.",
			"routing": {
				"send": {
					"property": "BundleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle Description",
			"name": "BundleDescription",
			"type": "string",
			"default": "",
			"description": "The description of the bundle.",
			"routing": {
				"send": {
					"property": "BundleDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image ID",
			"name": "ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the image that is used to create the bundle.",
			"routing": {
				"send": {
					"property": "ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Type",
			"name": "ComputeType",
			"type": "json",
			"default": "{}",
			"description": "Describes the compute type of the bundle.",
			"routing": {
				"send": {
					"property": "ComputeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Storage",
			"name": "UserStorage",
			"type": "json",
			"default": "{}",
			"description": "Describes the user volume for a WorkSpace bundle.",
			"routing": {
				"send": {
					"property": "UserStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Root Storage",
			"name": "RootStorage",
			"type": "json",
			"default": "{}",
			"description": "Describes the root volume for a WorkSpace bundle.",
			"routing": {
				"send": {
					"property": "RootStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateWorkspaceImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateWorkspaceImage",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Workspace Image",
					"value": "WorkspacesService.CreateWorkspaceImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the new WorkSpace image.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the new WorkSpace image.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace ID",
			"name": "WorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the source WorkSpace",
			"routing": {
				"send": {
					"property": "WorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.CreateWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.CreateWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Create Workspaces",
					"value": "WorkspacesService.CreateWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspaces",
			"name": "Workspaces",
			"type": "json",
			"default": "[\n  {\n    \"UserName\": {},\n    \"BundleId\": {},\n    \"VolumeEncryptionKey\": {},\n    \"UserVolumeEncryptionEnabled\": {},\n    \"RootVolumeEncryptionEnabled\": {},\n    \"WorkspaceProperties\": {},\n    \"Tags\": {}\n  }\n]",
			"description": "The WorkSpaces to create. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "Workspaces",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteClientBranding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Branding"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteClientBranding",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Client Branding",
					"value": "WorkspacesService.DeleteClientBranding"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Branding"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier of the WorkSpace for which you want to delete client branding.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Branding"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Platforms",
			"name": "Platforms",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The device type for which you want to delete client branding.",
			"routing": {
				"send": {
					"property": "Platforms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Branding"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteConnectClientAddIn",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Connect Client Add In",
					"value": "WorkspacesService.DeleteConnectClientAddIn"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Add In ID",
			"name": "AddInId",
			"type": "string",
			"default": "",
			"description": "The identifier of the client add-in to delete.",
			"routing": {
				"send": {
					"property": "AddInId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier for which the client add-in is configured.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteConnectionAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteConnectionAlias",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Connection Alias",
					"value": "WorkspacesService.DeleteConnectionAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The identifier of the connection alias to delete.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteIpGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteIpGroup",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Ip Group",
					"value": "WorkspacesService.DeleteIpGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the IP access control group.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Ip Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteTags",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Tags",
					"value": "WorkspacesService.DeleteTags"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag keys.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteWorkspaceBundle",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Workspace Bundle",
					"value": "WorkspacesService.DeleteWorkspaceBundle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Bundle ID",
			"name": "BundleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the bundle.",
			"routing": {
				"send": {
					"property": "BundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeleteWorkspaceImage",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Delete Workspace Image",
					"value": "WorkspacesService.DeleteWorkspaceImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image ID",
			"name": "ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the image.",
			"routing": {
				"send": {
					"property": "ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DeregisterWorkspaceDirectory",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Deregister Workspace Directory",
					"value": "WorkspacesService.DeregisterWorkspaceDirectory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Workspace Directory"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeAccount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeAccount",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Account",
					"value": "WorkspacesService.DescribeAccount"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeAccountModifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Modifications"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeAccountModifications",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Account Modifications",
					"value": "WorkspacesService.DescribeAccountModifications"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Modifications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Modifications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Modifications"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeClientBranding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Branding"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeClientBranding",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Client Branding",
					"value": "WorkspacesService.DescribeClientBranding"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Branding"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier of the WorkSpace for which you want to view client branding information.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Branding"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeClientProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeClientProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Client Properties",
					"value": "WorkspacesService.DescribeClientProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Ids",
			"name": "ResourceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The resource identifier, in the form of directory IDs.",
			"routing": {
				"send": {
					"property": "ResourceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Client Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeConnectClientAddIns",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Connect Client Add Ins",
					"value": "WorkspacesService.DescribeConnectClientAddIns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier for which the client add-in is configured.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connect Client Add Ins"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeConnectionAliasPermissions",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Connection Alias Permissions",
					"value": "WorkspacesService.DescribeConnectionAliasPermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The identifier of the connection alias.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Alias Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeConnectionAliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeConnectionAliases",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Connection Aliases",
					"value": "WorkspacesService.DescribeConnectionAliases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "Alias Ids",
			"name": "AliasIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the connection aliases to describe.",
			"routing": {
				"send": {
					"property": "AliasIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory associated with the connection alias.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of connection aliases to return.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connection Aliases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeIpGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeIpGroups",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Ip Groups",
					"value": "WorkspacesService.DescribeIpGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Group Ids",
			"name": "GroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of one or more IP access control groups.",
			"routing": {
				"send": {
					"property": "GroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeTags",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Tags",
					"value": "WorkspacesService.DescribeTags"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaceBundles",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspace Bundles",
					"value": "WorkspacesService.DescribeWorkspaceBundles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "Bundle Ids",
			"name": "BundleIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the bundles. You cannot combine this parameter with any other filter.",
			"routing": {
				"send": {
					"property": "BundleIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "Owner",
			"type": "string",
			"default": "",
			"description": "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
			"routing": {
				"send": {
					"property": "Owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. (You received this token from a previous call.)",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Bundles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaceDirectories",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspace Directories",
					"value": "WorkspacesService.DescribeWorkspaceDirectories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "Directory Ids",
			"name": "DirectoryIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the directories. If the value is null, all directories are retrieved.",
			"routing": {
				"send": {
					"property": "DirectoryIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of directories to return.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Directories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaceImagePermissions",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspace Image Permissions",
					"value": "WorkspacesService.DescribeWorkspaceImagePermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image ID",
			"name": "ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the image.",
			"routing": {
				"send": {
					"property": "ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Image Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaceImages",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspace Images",
					"value": "WorkspacesService.DescribeWorkspaceImages"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "Image Ids",
			"name": "ImageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifier of the image.",
			"routing": {
				"send": {
					"property": "ImageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "Image Type",
			"name": "ImageType",
			"type": "options",
			"default": "OWNED",
			"description": "The type (owned or shared) of the image.",
			"options": [
				{
					"name": "OWNED",
					"value": "OWNED"
				},
				{
					"name": "SHARED",
					"value": "SHARED"
				}
			],
			"routing": {
				"send": {
					"property": "ImageType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Images"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaceSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspace Snapshots",
					"value": "WorkspacesService.DescribeWorkspaceSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Snapshots"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace ID",
			"name": "WorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpace.",
			"routing": {
				"send": {
					"property": "WorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspace Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspaces",
					"value": "WorkspacesService.DescribeWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Workspace Ids",
			"name": "WorkspaceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>",
			"routing": {
				"send": {
					"property": "WorkspaceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "UserName",
			"type": "string",
			"default": "",
			"description": "The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.",
			"routing": {
				"send": {
					"property": "UserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Bundle ID",
			"name": "BundleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.",
			"routing": {
				"send": {
					"property": "BundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces Connection Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DescribeWorkspacesConnectionStatus",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Describe Workspaces Connection Status",
					"value": "WorkspacesService.DescribeWorkspacesConnectionStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces Connection Status"
					]
				}
			}
		},
		{
			"displayName": "Workspace Ids",
			"name": "WorkspaceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "WorkspaceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces Connection Status"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces Connection Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Workspaces Connection Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DisassociateConnectionAlias",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Disassociate Connection Alias",
					"value": "WorkspacesService.DisassociateConnectionAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Connection Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The identifier of the connection alias to disassociate.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Connection Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.DisassociateIpGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.DisassociateIpGroups",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Disassociate Ip Groups",
					"value": "WorkspacesService.DisassociateIpGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Ip Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Ip Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Ids",
			"name": "GroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of one or more IP access control groups.",
			"routing": {
				"send": {
					"property": "GroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Ip Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ImportClientBranding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ImportClientBranding",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Import Client Branding",
					"value": "WorkspacesService.ImportClientBranding"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier of the WorkSpace for which you want to import client branding.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Windows",
			"name": "DeviceTypeWindows",
			"type": "json",
			"default": "{\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for Windows devices.",
			"routing": {
				"send": {
					"property": "DeviceTypeWindows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Osx",
			"name": "DeviceTypeOsx",
			"type": "json",
			"default": "{\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for macOS devices.",
			"routing": {
				"send": {
					"property": "DeviceTypeOsx",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Android",
			"name": "DeviceTypeAndroid",
			"type": "json",
			"default": "{\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for Android devices.",
			"routing": {
				"send": {
					"property": "DeviceTypeAndroid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Ios",
			"name": "DeviceTypeIos",
			"type": "json",
			"default": "{\n  \"Logo2x\": {},\n  \"Logo3x\": {},\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for iOS devices.",
			"routing": {
				"send": {
					"property": "DeviceTypeIos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Linux",
			"name": "DeviceTypeLinux",
			"type": "json",
			"default": "{\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for Linux devices.",
			"routing": {
				"send": {
					"property": "DeviceTypeLinux",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Device Type Web",
			"name": "DeviceTypeWeb",
			"type": "json",
			"default": "{\n  \"SupportEmail\": {},\n  \"SupportLink\": {},\n  \"ForgotPasswordLink\": {},\n  \"LoginMessage\": {}\n}",
			"description": "The branding information to import for web access.",
			"routing": {
				"send": {
					"property": "DeviceTypeWeb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Client Branding"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ImportWorkspaceImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ImportWorkspaceImage",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Import Workspace Image",
					"value": "WorkspacesService.ImportWorkspaceImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ec 2 Image ID",
			"name": "Ec2ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the EC2 image.",
			"routing": {
				"send": {
					"property": "Ec2ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ingestion Process",
			"name": "IngestionProcess",
			"type": "options",
			"default": "BYOL_REGULAR",
			"description": "<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href=\"http://aws.amazon.com/workspaces/core/\">Amazon WorkSpaces Core</a>.</p> </note>",
			"options": [
				{
					"name": "BYOL REGULAR",
					"value": "BYOL_REGULAR"
				},
				{
					"name": "BYOL GRAPHICS",
					"value": "BYOL_GRAPHICS"
				},
				{
					"name": "BYOL GRAPHICSPRO",
					"value": "BYOL_GRAPHICSPRO"
				},
				{
					"name": "BYOL GRAPHICS G 4 DN",
					"value": "BYOL_GRAPHICS_G4DN"
				},
				{
					"name": "BYOL REGULAR WSP",
					"value": "BYOL_REGULAR_WSP"
				},
				{
					"name": "BYOL REGULAR BYOP",
					"value": "BYOL_REGULAR_BYOP"
				},
				{
					"name": "BYOL GRAPHICS G 4 DN BYOP",
					"value": "BYOL_GRAPHICS_G4DN_BYOP"
				}
			],
			"routing": {
				"send": {
					"property": "IngestionProcess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Name",
			"name": "ImageName",
			"type": "string",
			"default": "",
			"description": "The name of the WorkSpace image.",
			"routing": {
				"send": {
					"property": "ImageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Description",
			"name": "ImageDescription",
			"type": "string",
			"default": "",
			"description": "The description of the WorkSpace image.",
			"routing": {
				"send": {
					"property": "ImageDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags. Each WorkSpaces resource can have a maximum of 50 tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Applications",
			"name": "Applications",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html\"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>",
			"routing": {
				"send": {
					"property": "Applications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Workspace Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ListAvailableManagementCidrRanges",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service List Available Management Cidr Ranges",
					"value": "WorkspacesService.ListAvailableManagementCidrRanges"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Management Cidr Range Constraint",
			"name": "ManagementCidrRangeConstraint",
			"type": "string",
			"default": "",
			"description": "The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).",
			"routing": {
				"send": {
					"property": "ManagementCidrRangeConstraint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Management Cidr Ranges"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.MigrateWorkspace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Migrate Workspace"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.MigrateWorkspace",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Migrate Workspace",
					"value": "WorkspacesService.MigrateWorkspace"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Migrate Workspace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Workspace ID",
			"name": "SourceWorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpace to migrate from.",
			"routing": {
				"send": {
					"property": "SourceWorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Migrate Workspace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "BundleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the target bundle type to migrate the WorkSpace to.",
			"routing": {
				"send": {
					"property": "BundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Migrate Workspace"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Migrate Workspace"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyAccount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Account"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyAccount",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Account",
					"value": "WorkspacesService.ModifyAccount"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Account"
					]
				}
			}
		},
		{
			"displayName": "Dedicated Tenancy Support",
			"name": "DedicatedTenancySupport",
			"type": "options",
			"default": "ENABLED",
			"description": "The status of BYOL.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "DedicatedTenancySupport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Account"
					]
				}
			}
		},
		{
			"displayName": "Dedicated Tenancy Management Cidr Range",
			"name": "DedicatedTenancyManagementCidrRange",
			"type": "string",
			"default": "",
			"description": "The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.",
			"routing": {
				"send": {
					"property": "DedicatedTenancyManagementCidrRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Account"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Account"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyCertificateBasedAuthProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Certificate Based Auth Properties",
					"value": "WorkspacesService.ModifyCertificateBasedAuthProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifiers, in the form of directory IDs.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"displayName": "Certificate Based Auth Properties",
			"name": "CertificateBasedAuthProperties",
			"type": "json",
			"default": "{\n  \"CertificateAuthorityArn\": {}\n}",
			"description": "The properties of the certificate-based authentication.",
			"routing": {
				"send": {
					"property": "CertificateBasedAuthProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"displayName": "Properties To Delete",
			"name": "PropertiesToDelete",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The properties of the certificate-based authentication you want to delete.",
			"routing": {
				"send": {
					"property": "PropertiesToDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Certificate Based Auth Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyClientProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Client Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyClientProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Client Properties",
					"value": "WorkspacesService.ModifyClientProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Client Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifiers, in the form of directory IDs.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Client Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Properties",
			"name": "ClientProperties",
			"type": "json",
			"default": "{\n  \"LogUploadEnabled\": {}\n}",
			"description": "Information about the Amazon WorkSpaces client.",
			"routing": {
				"send": {
					"property": "ClientProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Client Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Client Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifySamlProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifySamlProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Saml Properties",
					"value": "WorkspacesService.ModifySamlProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier for which you want to configure SAML properties.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"displayName": "Saml Properties",
			"name": "SamlProperties",
			"type": "json",
			"default": "{\n  \"UserAccessUrl\": {},\n  \"RelayStateParameterName\": {}\n}",
			"description": "The properties for configuring SAML 2.0 authentication.",
			"routing": {
				"send": {
					"property": "SamlProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"displayName": "Properties To Delete",
			"name": "PropertiesToDelete",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "PropertiesToDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Saml Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Selfservice Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifySelfservicePermissions",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Selfservice Permissions",
					"value": "WorkspacesService.ModifySelfservicePermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Selfservice Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Selfservice Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Selfservice Permissions",
			"name": "SelfservicePermissions",
			"type": "json",
			"default": "{\n  \"IncreaseVolumeSize\": {},\n  \"ChangeComputeType\": {},\n  \"SwitchRunningMode\": {},\n  \"RebuildWorkspace\": {}\n}",
			"description": "The permissions to enable or disable self-service capabilities.",
			"routing": {
				"send": {
					"property": "SelfservicePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Selfservice Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Selfservice Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Access Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyWorkspaceAccessProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Workspace Access Properties",
					"value": "WorkspacesService.ModifyWorkspaceAccessProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Access Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Access Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace Access Properties",
			"name": "WorkspaceAccessProperties",
			"type": "json",
			"default": "{\n  \"DeviceTypeOsx\": {},\n  \"DeviceTypeWeb\": {},\n  \"DeviceTypeIos\": {},\n  \"DeviceTypeAndroid\": {},\n  \"DeviceTypeChromeOs\": {},\n  \"DeviceTypeZeroClient\": {},\n  \"DeviceTypeLinux\": {}\n}",
			"description": "The device types and operating systems to enable or disable for access.",
			"routing": {
				"send": {
					"property": "WorkspaceAccessProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Access Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Access Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Creation Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyWorkspaceCreationProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Workspace Creation Properties",
					"value": "WorkspacesService.ModifyWorkspaceCreationProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Creation Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Creation Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace Creation Properties",
			"name": "WorkspaceCreationProperties",
			"type": "json",
			"default": "{\n  \"EnableInternetAccess\": {},\n  \"DefaultOu\": {},\n  \"CustomSecurityGroupId\": {},\n  \"UserEnabledAsLocalAdministrator\": {},\n  \"EnableMaintenanceMode\": {}\n}",
			"description": "The default properties for creating WorkSpaces.",
			"routing": {
				"send": {
					"property": "WorkspaceCreationProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Creation Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Creation Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyWorkspaceProperties",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Workspace Properties",
					"value": "WorkspacesService.ModifyWorkspaceProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace ID",
			"name": "WorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpace.",
			"routing": {
				"send": {
					"property": "WorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace Properties",
			"name": "WorkspaceProperties",
			"type": "json",
			"default": "{\n  \"RunningModeAutoStopTimeoutInMinutes\": {},\n  \"RootVolumeSizeGib\": {},\n  \"UserVolumeSizeGib\": {},\n  \"ComputeTypeName\": {},\n  \"Protocols\": {}\n}",
			"description": "The properties of the WorkSpace.",
			"routing": {
				"send": {
					"property": "WorkspaceProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.ModifyWorkspaceState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace State"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.ModifyWorkspaceState",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Modify Workspace State",
					"value": "WorkspacesService.ModifyWorkspaceState"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace ID",
			"name": "WorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpace.",
			"routing": {
				"send": {
					"property": "WorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace State",
			"name": "WorkspaceState",
			"type": "options",
			"default": "AVAILABLE",
			"description": "The WorkSpace state.",
			"options": [
				{
					"name": "AVAILABLE",
					"value": "AVAILABLE"
				},
				{
					"name": "ADMIN MAINTENANCE",
					"value": "ADMIN_MAINTENANCE"
				}
			],
			"routing": {
				"send": {
					"property": "WorkspaceState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Workspace State"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.RebootWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.RebootWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Reboot Workspaces",
					"value": "WorkspacesService.RebootWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reboot Workspace Requests",
			"name": "RebootWorkspaceRequests",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "RebootWorkspaceRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.RebuildWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rebuild Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.RebuildWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Rebuild Workspaces",
					"value": "WorkspacesService.RebuildWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rebuild Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rebuild Workspace Requests",
			"name": "RebuildWorkspaceRequests",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The WorkSpace to rebuild. You can specify a single WorkSpace.",
			"routing": {
				"send": {
					"property": "RebuildWorkspaceRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rebuild Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rebuild Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.RegisterWorkspaceDirectory",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Register Workspace Directory",
					"value": "WorkspacesService.RegisterWorkspaceDirectory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.",
			"routing": {
				"send": {
					"property": "SubnetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Enable Work Docs",
			"name": "EnableWorkDocs",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.",
			"routing": {
				"send": {
					"property": "EnableWorkDocs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Enable Self Service",
			"name": "EnableSelfService",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether self-service capabilities are enabled or disabled.",
			"routing": {
				"send": {
					"property": "EnableSelfService",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Tenancy",
			"name": "Tenancy",
			"type": "options",
			"default": "DEDICATED",
			"description": "Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html\">Bring Your Own Windows Desktop Images</a>.",
			"options": [
				{
					"name": "DEDICATED",
					"value": "DEDICATED"
				},
				{
					"name": "SHARED",
					"value": "SHARED"
				}
			],
			"routing": {
				"send": {
					"property": "Tenancy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags associated with the directory.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Workspace Directory"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.RestoreWorkspace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restore Workspace"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.RestoreWorkspace",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Restore Workspace",
					"value": "WorkspacesService.RestoreWorkspace"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restore Workspace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workspace ID",
			"name": "WorkspaceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the WorkSpace.",
			"routing": {
				"send": {
					"property": "WorkspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restore Workspace"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Restore Workspace"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.RevokeIpRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.RevokeIpRules",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Revoke Ip Rules",
					"value": "WorkspacesService.RevokeIpRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Ip Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the group.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Ip Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Rules",
			"name": "UserRules",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The rules to remove from the group.",
			"routing": {
				"send": {
					"property": "UserRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Ip Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.StartWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.StartWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Start Workspaces",
					"value": "WorkspacesService.StartWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Workspace Requests",
			"name": "StartWorkspaceRequests",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The WorkSpaces to start. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "StartWorkspaceRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.StopWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.StopWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Stop Workspaces",
					"value": "WorkspacesService.StopWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stop Workspace Requests",
			"name": "StopWorkspaceRequests",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The WorkSpaces to stop. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "StopWorkspaceRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.TerminateWorkspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Workspaces"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.TerminateWorkspaces",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Terminate Workspaces",
					"value": "WorkspacesService.TerminateWorkspaces"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Workspaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Terminate Workspace Requests",
			"name": "TerminateWorkspaceRequests",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.",
			"routing": {
				"send": {
					"property": "TerminateWorkspaceRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Workspaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.UpdateConnectClientAddIn",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Update Connect Client Add In",
					"value": "WorkspacesService.UpdateConnectClientAddIn"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Add In ID",
			"name": "AddInId",
			"type": "string",
			"default": "",
			"description": "The identifier of the client add-in to update.",
			"routing": {
				"send": {
					"property": "AddInId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The directory identifier for which the client add-in is configured.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the client add-in.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "URL",
			"type": "string",
			"default": "",
			"description": "The endpoint URL of the Amazon Connect client add-in.",
			"routing": {
				"send": {
					"property": "URL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect Client Add In"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Alias Permission"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.UpdateConnectionAliasPermission",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Update Connection Alias Permission",
					"value": "WorkspacesService.UpdateConnectionAliasPermission"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Alias Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The identifier of the connection alias that you want to update permissions for.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Alias Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Alias Permission",
			"name": "ConnectionAliasPermission",
			"type": "json",
			"default": "{\n  \"AllowAssociation\": {}\n}",
			"description": "Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "ConnectionAliasPermission",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Alias Permission"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connection Alias Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rules Of Ip Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.UpdateRulesOfIpGroup",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Update Rules Of Ip Group",
					"value": "WorkspacesService.UpdateRulesOfIpGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rules Of Ip Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the group.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rules Of Ip Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Rules",
			"name": "UserRules",
			"type": "json",
			"default": "[\n  {\n    \"ruleDesc\": {}\n  }\n]",
			"description": "One or more rules.",
			"routing": {
				"send": {
					"property": "UserRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rules Of Ip Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rules Of Ip Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.UpdateWorkspaceBundle",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Update Workspace Bundle",
					"value": "WorkspacesService.UpdateWorkspaceBundle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Bundle ID",
			"name": "BundleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the bundle.",
			"routing": {
				"send": {
					"property": "BundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Image ID",
			"name": "ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the image.",
			"routing": {
				"send": {
					"property": "ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Bundle"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkspacesService.UpdateWorkspaceImagePermission",
			"type": "options",
			"options": [
				{
					"name": "Workspaces Service Update Workspace Image Permission",
					"value": "WorkspacesService.UpdateWorkspaceImagePermission"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image ID",
			"name": "ImageId",
			"type": "string",
			"default": "",
			"description": "The identifier of the image.",
			"routing": {
				"send": {
					"property": "ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Allow Copy Image",
			"name": "AllowCopyImage",
			"type": "boolean",
			"default": true,
			"description": "The permission to copy the image. This permission can be revoked only after an image has been shared.",
			"routing": {
				"send": {
					"property": "AllowCopyImage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shared Account ID",
			"name": "SharedAccountId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>",
			"routing": {
				"send": {
					"property": "SharedAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workspace Image Permission"
					]
				}
			}
		},
];
