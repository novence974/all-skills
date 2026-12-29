# Microsoft OneDrive — setup detail

Detail for `references/providers/onedrive.md`: full interactive config transcript, creating your own Azure client ID (Personal and Business), the app-only client-credentials flow, and delegated admin impersonation. Open when setting up a remote or an Azure app; the main file has the condensed version.

## Configuration

The initial setup for OneDrive involves getting a token from
Microsoft which you need to do in your browser.  `rclone config` walks
you through it.

Here is an example of how to make a remote called `remote`.  First run:

```console
rclone config
```

This will guide you through an interactive setup process:

```text
e) Edit existing remote
n) New remote
d) Delete remote
r) Rename remote
c) Copy remote
s) Set configuration password
q) Quit config
e/n/d/r/c/s/q> n
name> remote
Type of storage to configure.
Enter a string value. Press Enter for the default ("").
Choose a number from below, or type in your own value
[snip]
XX / Microsoft OneDrive
   \ "onedrive"
[snip]
Storage> onedrive
Microsoft App Client Id
Leave blank normally.
Enter a string value. Press Enter for the default ("").
client_id>
Microsoft App Client Secret
Leave blank normally.
Enter a string value. Press Enter for the default ("").
client_secret>
Edit advanced config? (y/n)
y) Yes
n) No
y/n> n
Remote config
Use web browser to automatically authenticate rclone with remote?
 * Say Y if the machine running rclone has a web browser you can use
 * Say N if running rclone on a (remote) machine without web browser access
If not sure try Y. If Y failed, try N.
y) Yes
n) No
y/n> y
If your browser doesn't open automatically go to the following link: http://127.0.0.1:53682/auth
Log in and authorize rclone for access
Waiting for code...
Got code
Choose a number from below, or type in an existing value
 1 / OneDrive Personal or Business
   \ "onedrive"
 2 / Sharepoint site
   \ "sharepoint"
 3 / Type in driveID
   \ "driveid"
 4 / Type in SiteID
   \ "siteid"
 5 / Search a Sharepoint site
   \ "search"
Your choice> 1
Found 1 drives, please select the one you want to use:
0: OneDrive (business) id=b!Eqwertyuiopasdfghjklzxcvbnm-7mnbvcxzlkjhgfdsapoiuytrewqk
Chose drive to use:> 0
Found drive 'root' of type 'business', URL: https://org-my.sharepoint.com/personal/you/Documents
Is that okay?
y) Yes
n) No
y/n> y
Configuration complete.
Options:
- type: onedrive
- token: {"access_token":"youraccesstoken","token_type":"Bearer","refresh_token":"yourrefreshtoken","expiry":"2018-08-26T22:39:52.486512262+08:00"}
- drive_id: b!Eqwertyuiopasdfghjklzxcvbnm-7mnbvcxzlkjhgfdsapoiuytrewqk
- drive_type: business
Keep this "remote" remote?
y) Yes this is OK
e) Edit this remote
d) Delete this remote
y/e/d> y
```

See the [remote setup docs](/remote_setup/) for how to set it up on a
machine without an internet-connected web browser available.

Note that rclone runs a webserver on your local machine to collect the
token as returned from Microsoft. This only runs from the moment it
opens your browser to the moment you get back the verification
code.  This is on `http://127.0.0.1:53682/` and it may require
you to allow this loopback callback temporarily in your host firewall; do
not expose the callback listener to other machines.

Once configured you can then use `rclone` like this (replace `remote` with the
name you gave your remote):

List directories in top level of your OneDrive

```console
rclone lsd remote:
```

List all the files in your OneDrive

```console
rclone ls remote:
```

To copy a local directory to an OneDrive directory called backup

```console
rclone copy /home/source remote:backup
```

### Getting your own Client ID and Key

rclone uses a default Client ID when talking to OneDrive, unless a custom
`client_id` is specified in the config. The default Client ID and Key are
shared by all rclone users when performing requests.

You may choose to create and use your own Client ID, in case the default one
does not work well for you. For example, you might see throttling.

#### Creating Client ID for OneDrive Personal

To create your own Client ID, please follow these steps:

1. Open <https://portal.azure.com/?quickstart=true#view/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/~/Overview>
  and then under the `Add` menu click `App registration`.
   - If you have not created an Azure account, you will be prompted to. This is free,
   but you need to provide a phone number, address, and credit card for identity
   verification.
2. Enter a name for your app, choose account type `Accounts in any organizational
   directory (Any Azure AD directory - Multitenant) and personal Microsoft accounts
   (e.g. Skype, Xbox)`,
  select `Web` in `Redirect URI`, then type (do not copy and paste)
  `http://localhost:53682/` and click Register. Copy and keep the
  `Application (client) ID` under the app name for later use.
3. Under `manage` select `Certificates & secrets`, click `New client secret`.
  Enter a description (can be anything) and set `Expires` to 24 months.
  Copy and keep that secret *Value* for later use (you *won't* be able to see
  this value afterwards).
4. Under `manage` select `API permissions`, click `Add a permission` and select
  `Microsoft Graph` then select `delegated permissions`.
5. Search and select the following permissions: `Files.Read`, `Files.ReadWrite`,
  `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read` and
  `Sites.Read.All` (if custom access scopes are configured, select the
  permissions accordingly). Once selected click `Add permissions` at the bottom.

Now the application is complete. Run `rclone config` to create or edit a OneDrive
remote. Supply the app ID and password as Client ID and Secret, respectively.
rclone will walk you through the remaining steps.

The access_scopes option allows you to configure the permissions requested by rclone.
See [Microsoft Docs](https://docs.microsoft.com/en-us/graph/permissions-reference#files-permissions)
for more information about the different scopes.

The `Sites.Read.All` permission is required if you need to
search SharePoint sites when configuring the remote.
However, if that permission is not assigned, you need to exclude `Sites.Read.All`
from your access scopes or set `disable_site_permission` option to true in the
advanced options.

#### Creating Client ID for OneDrive Business

The steps for OneDrive Personal may or may not work for OneDrive Business,
depending on the security settings of the organization.
A common error is that the publisher of the App is not verified.

You may try to [verify your account](https://docs.microsoft.com/en-us/azure/active-directory/develop/publisher-verification-overview),
or try to limit the App to your organization only, as shown below.

1. Make sure to create the App with your business account.
2. Follow the steps above to create an App. However, we need a different account
   type here: `Accounts in this organizational directory only (*** - Single tenant)`.
   Note that you can also change the account type after creating the App.
3. Find the [tenant ID](https://docs.microsoft.com/en-us/azure/active-directory/fundamentals/active-directory-how-to-find-tenant)
   of your organization.
4. In the rclone config, set `auth_url` to `https://login.microsoftonline.com/YOUR_TENANT_ID/oauth2/v2.0/authorize`.
5. In the rclone config, set `token_url` to `https://login.microsoftonline.com/YOUR_TENANT_ID/oauth2/v2.0/token`.

Note: If you have a special region, you may need a different host in step 4 and 5.
Here are some hints.

### Using OAuth Client Credential flow

OAuth Client Credential flow will allow rclone to use permissions
directly associated with the Azure AD Enterprise application, rather than
adopting the context of an Azure AD user account.

This flow can be enabled by following the steps below:

1. Create the Enterprise App registration in the Azure AD portal and obtain a
   Client ID and Client Secret as described above.
2. Ensure that the application has the necessary *Application permissions*
   and administrator consent. Prefer the least privilege required by the job.
3. Configure the remote, ensuring that *Client ID* and *Client Secret* are
   entered correctly.
4. In the *Advanced Config* section, enter `true` for `client_credentials` and
   in the `tenant` section enter the tenant ID.

Of the connection types, the "onedrive" option does not
work. You can use the "sharepoint" option or if that does not find the
correct drive ID type it in manually with the "driveid" option.

To back up any user's data using this flow, grant your Azure AD
application the necessary Microsoft Graph *Application permissions*
(such as `Files.Read.All`, `Sites.Read.All` and/or `Sites.Selected`).
Broad `.All` application permissions can grant access across the tenant.
`Sites.Selected` additionally requires an explicit grant on each intended site;
consent alone grants no site access. Even with the required resource grants,
rclone needs to know *which user or drive* you want. Supply a specific
`drive_id` corresponding to that user's OneDrive, or a SharePoint site
ID for SharePoint libraries. You can obtain a user's drive ID using
Microsoft Graph (e.g. `/users/{userUPN}/drive`) and then configure it
in rclone. Once the correct drive ID is provided, rclone will back up
that user's data using the app-only token without requiring their
credentials.

**NOTE** Assigning permissions directly to the application means that
anyone with the *Client ID* and *Client Secret* can access your
OneDrive files. Take care to safeguard these credentials.

### Impersonate other users as Admin

For the delegated administrator workflow below, authenticate as the authorized
admin and configure a remote for each target drive. This grants access to that
user's files; it is not required when using the separately documented app-only
client credential flow.

1. In [Microsoft 365 Admin Center](https://admin.microsoft.com), open each user
   you need to "impersonate" and go to the OneDrive section. There is a heading
   called "Get access to files", you need to click to create the link, this
   creates the link of the format
   `https://{tenant}-my.sharepoint.com/personal/{user_name_domain_tld}/` but also
   changes the permissions so your admin user has access.
2. Then in powershell run the following commands:

   ```console
   Install-Module Microsoft.Graph -Scope CurrentUser -Repository PSGallery -Force
   Import-Module Microsoft.Graph.Files
   Connect-MgGraph -Scopes "Files.ReadWrite.All"
   # Follow the steps to allow access to your admin user
   # Then run this for each user you want to impersonate to get the Drive ID
   Get-MgUserDefaultDrive -UserId '{emailaddress}'
   # This will give you output of the format:
   # Name     Id                                                                 DriveType CreatedDateTime
   # ----     --                                                                 --------- ---------------
   # OneDrive b!XYZ123                                                           business  14/10/2023    1:00:58 pm
   ```

3. Then in rclone add a onedrive remote type, and use the `Type in driveID`
   with the DriveID you got in the previous step. One remote per user. It will
   then confirm the drive ID, and hopefully give you a message of
   `Found drive "root" of type "business"` and then include the URL of the format
   `https://{tenant}-my.sharepoint.com/personal/{user_name_domain_tld}/Documents`

## Detail Files

- `~/workspace/custom-skills/rclone-cli/references/providers/onedrive.md` — condensed main document. Open first.
- `~/workspace/custom-skills/rclone-cli/onedrive-options-detail.md` — exact option properties and metadata reference.
- `~/workspace/custom-skills/rclone-cli/onedrive-troubleshooting-detail.md` — full error entries and workarounds.
- `~/workspace/custom-skills/rclone-cli/onedrive-metadata-detail.md` — system-metadata fields and permissions JSON reference.
