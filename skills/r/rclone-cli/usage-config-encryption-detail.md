# Configuration encryption — detail

Detail split from `references/usage.md` (official docs: https://rclone.org/docs/). Open to encrypt/decrypt the config or supply its password via environment/password-command on macOS, Linux or Windows. This is a documentation snapshot; confirm flags/defaults against the installed binary (`rclone help flags`) before relying on them. Never put real credentials in commands, logs or files.

## Configuration encryption

Your configuration file contains information for logging in to
your cloud services. This means that you should keep your
`rclone.conf` file in a secure location.

If you are in an environment where that isn't possible, you can
add a password to your configuration. This means that you will
have to supply the password every time you start rclone.

To add a password to your rclone configuration, execute `rclone config`.

```console
$ rclone config
Current remotes:

e) Edit existing remote
n) New remote
d) Delete remote
s) Set configuration password
q) Quit config
e/n/d/s/q>
```

Go into `s`, Set configuration password:

```text
e/n/d/s/q> s
Your configuration is not encrypted.
If you add a password, you will protect your login information to cloud services.
a) Add Password
q) Quit to main menu
a/q> a
Enter NEW configuration password:
password:
Confirm NEW password:
password:
Password set
Your configuration is encrypted.
c) Change Password
u) Unencrypt configuration
q) Quit to main menu
c/u/q>
```

Your configuration is now encrypted, and every time you start rclone
you will have to supply the password. See below for details.
In the same menu, you can change the password or completely remove
encryption from your configuration.

There is no way to recover the configuration if you lose your password.

You can also use

- [rclone config encryption set](https://rclone.org/commands/rclone_config_encryption_set/)
  to set the config encryption directly
- [rclone config encryption remove](https://rclone.org/commands/rclone_config_encryption_remove/)
  to remove it
- [rclone config encryption check](https://rclone.org/commands/rclone_config_encryption_check/)
  to check that it is encrypted properly.

rclone uses [nacl secretbox](https://godoc.org/golang.org/x/crypto/nacl/secretbox)
which in turn uses XSalsa20 and Poly1305 to encrypt and authenticate
your configuration with secret-key cryptography.
The password is SHA-256 hashed, which produces the key for secretbox.
The hashed password is not stored.

While this provides very good security, we do not recommend storing
your encrypted rclone configuration in public if it contains sensitive
information, maybe except if you use a very strong password.

If it is safe in your environment, you can set the `RCLONE_CONFIG_PASS`
environment variable to contain your password, in which case it will be
used for decrypting the configuration.

You can set this for a session from a script.  For unix like systems
save this to a file called `set-rclone-password`:

```sh
#!/bin/echo Source this file don't run it

read -s RCLONE_CONFIG_PASS
export RCLONE_CONFIG_PASS
```

Then source the file when you want to use it.  From the shell you
would do `source set-rclone-password`.  It will then ask you for the
password and set it in the environment variable.

An alternate means of supplying the password is to provide a script
which will retrieve the password and print on standard output.  This
script should have a fully specified path name and not rely on any
environment variables.  The script is supplied either via
[`--password-command="..."`](usage-options-metadata-refresh-detail.md) command line argument or via the
`RCLONE_PASSWORD_COMMAND` environment variable.

One useful example of this is using the `passwordstore` application
to retrieve the password:

```console
export RCLONE_PASSWORD_COMMAND="pass rclone/config"
```

If the `passwordstore` password manager holds the password for the
rclone configuration, using the script method means the password
is primarily protected by the `passwordstore` system, and is never
embedded in the clear in scripts, nor available for examination
using the standard commands available.  It is quite possible with
long running rclone sessions for copies of passwords to be innocently
captured in log files or terminal scroll buffers, etc.  Using the
script method of supplying the password enhances the security of
the config password considerably.

If you are running rclone inside a script, unless you are using the
`--password-command` method, you might want to disable
password prompts. To do that, pass the parameter
`--ask-password=false` to rclone. This will make rclone fail instead
of asking for a password if `RCLONE_CONFIG_PASS` doesn't contain
a valid password, and `--password-command` has not been supplied.

Whenever running commands that may be affected by options in a
configuration file, rclone will look for an existing file according
to the rules in [the `--config` detail](usage-options-backup-config-detail.md), and load any it
finds. If an encrypted file is found, this includes decrypting it,
with the possible consequence of a password prompt. When executing
a command line that you know are not actually using anything from such
a configuration file, you can avoid it being loaded by overriding the
location, e.g. with one of the documented special values for
memory-only configuration. Since only backend options can be stored
in configuration files, this is normally unnecessary for commands
that do not operate on backends, e.g. `completion`. However,
it will be relevant for commands that do operate on backends in
general, but are used without referencing a stored remote, e.g.
listing local filesystem paths, or
[connection strings](usage-paths-connection-detail.md): `rclone --config="" ls .`

### Configuration encryption cheatsheet

You can quickly apply a configuration encryption without plain-text
at rest or transfer. Detailed instructions for popular OSes:

#### Mac

- Generate and store a password

  ```console
  security add-generic-password -a rclone -s config -w $(openssl rand -base64 40)
  ```

- Add the retrieval instruction to your `.zprofile` / `.profile`

  ```console
  export RCLONE_PASSWORD_COMMAND="/usr/bin/security find-generic-password -a rclone -s config -w"
  ```

#### Linux

- Prerequisite: Linux doesn't come with a default password manager. Let's install
    the "pass" utility using a package manager, e.g. `apt install pass`,
    `yum install pass`, [etc.](https://www.passwordstore.org/#download);
    then initialize a password store: `pass init rclone`.

- Generate and store a password

  ```console
  echo $(openssl rand -base64 40) | pass insert -m rclone/config
  ```

- Add the retrieval instruction

  ```console
  export RCLONE_PASSWORD_COMMAND="/usr/bin/pass rclone/config"
  ```

#### Windows

Use a supported credential store or a reviewed password helper appropriate to the installed PowerShell version. `RCLONE_PASSWORD_COMMAND` must name an executable command, not a bare expression: the helper needs an absolute executable path, must print only the password to stdout, and should be tested locally with its actual quoting and same-user permissions. Do not use System.Web Membership as a cross-version password generator or assume Export-Clixml is portable across users/machines.

#### Encrypt the config file (all systems)

- Execute `rclone config`, and select option `s) Set configuration password`

- Add/update the password from previous steps
