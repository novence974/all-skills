# S3 provider table and AWS configuration transcript

Detail for `references/providers/s3.md`. Provider table, paths, and the full interactive AWS `rclone config` transcript. Bundled upstream snapshot: verify against `rclone version`, `rclone help backend s3`, and provider docs before relying on endpoints, defaults, prices, or workarounds. Keys shown are placeholders. Root-relative links refer to https://rclone.org/ and fragment links to anchors on https://rclone.org/s3/, not to files here. Where a setup transcript and the generated options differ, prefer `rclone help backend s3` and the generated options, and verify with the provider.

---
title: "Amazon S3"
description: "Rclone docs for Amazon S3"
versionIntroduced: "v0.91"
---

> **Official documentation:** [https://rclone.org/s3/](https://rclone.org/s3/)
# Amazon S3 Storage Providers

## Snapshot and operational limits

This bundled upstream reference is a snapshot, not a guarantee that every option,
endpoint, price, provider claim, or historical workaround matches your installed
rclone release. Check `rclone version`, `rclone help backend s3`, and the linked
provider documentation before relying on them. Root-relative links below refer
to https://rclone.org/, not files in this repository.

Use only authorized buckets and prefixes. Review a `--dry-run` for sync, deletion,
cleanup, and restore examples before applying changes; sync can delete destination
objects, and cleanup-hidden permanently removes recoverable versions. Confirm the
exact account, endpoint, direction, filters, and expected costs first. Bucket
creation, public ACLs, versioning, retention, and legal-hold changes require an
explicitly approved scope; COMPLIANCE retention cannot be shortened during its term.
Keep buckets private by default. AWS buckets with Bucket owner enforced Object
Ownership disable ACLs; omit ACL headers unless the target explicitly requires one.

All displayed keys are placeholders. Protect configuration files and prefer scoped,
short-lived credentials. Do not paste secrets into logs, shell history, process
arguments, or tickets. SDK body/signing debug logs may expose sensitive data.
Use HTTPS with certificate verification outside isolated loopback labs; HTTP LAN
and appliance examples below require a separately protected trusted network.
Listing, retrieval, restore, storage, and request charges vary by provider.


The S3 backend can be used with a number of different providers:

<!-- markdownlint-capture -->
<!-- markdownlint-disable line-length no-bare-urls -->

| Provider | Configuration |
|---|---|
| [AWS S3](https://aws.amazon.com/s3/) | [rclone config](https://rclone.org/s3/#configuration) |
| [Alibaba Cloud (Aliyun) Object Storage System (OSS)](https://www.alibabacloud.com/product/oss/) | [rclone config](https://rclone.org/s3/#alibaba-oss) |
| [Ceph](http://ceph.com/) | [rclone config](https://rclone.org/s3/#ceph) |
| [China Mobile Ecloud Elastic Object Storage (EOS)](https://ecloud.10086.cn/home/product-introduction/eos/) | [rclone config](https://rclone.org/s3/#china-mobile-ecloud-eos) |
| [Cloudflare R2](https://blog.cloudflare.com/r2-open-beta/) | [rclone config](https://rclone.org/s3/#cloudflare-r2) |
| [Arvan Cloud Object Storage (AOS)](https://www.arvancloud.com/en/products/cloud-storage) | [rclone config](https://rclone.org/s3/#arvan-cloud) |
| [Bizfly Cloud Simple Storage](https://bizflycloud.vn/) | [rclone config](https://rclone.org/s3/#bizflycloud) |
| [Cubbit DS3](https://cubbit.io/ds3-cloud) | [rclone config](https://rclone.org/s3/#Cubbit) |
| [DigitalOcean Spaces](https://www.digitalocean.com/products/object-storage/) | [rclone config](https://rclone.org/s3/#digitalocean-spaces) |
| [Dreamhost](https://www.dreamhost.com/cloud/storage/) | [rclone config](https://rclone.org/s3/#dreamhost) |
| [Exaba](https://exaba.com/) | [rclone config](https://rclone.org/s3/#exaba) |
| [Fastly Object Storage](https://www.fastly.com/products/storage) | [rclone config](https://rclone.org/s3/#fastly) |
| [FileLu S5 (S3-Compatible Object Storage)](https://s5lu.com/) | [rclone config](https://rclone.org/s3/#filelu-s5) |
| [GCS](https://cloud.google.com/storage/docs) | [rclone config](https://rclone.org/s3/#google-cloud-storage) |
| [Hetzner](https://www.hetzner.com/storage/object-storage/) | [rclone config](https://rclone.org/s3/#hetzner) |
| [Huawei OBS](https://www.huaweicloud.com/intl/en-us/product/obs.html) | [rclone config](https://rclone.org/s3/#huawei-obs) |
| [IBM COS S3](http://www.ibm.com/cloud/object-storage) | [rclone config](https://rclone.org/s3/#ibm-cos-s3) |
| [IDrive e2](https://www.idrive.com/e2/?refer=rclone) | [rclone config](https://rclone.org/s3/#idrive-e2) |
| [Intercolo Object Storage](https://intercolo.de/object-storage) | [rclone config](https://rclone.org/s3/#intercolo) |
| [IONOS Cloud](https://cloud.ionos.com/storage/object-storage) | [rclone config](https://rclone.org/s3/#ionos) |
| [Leviia Object Storage](https://www.leviia.com/object-storage/) | [rclone config](https://rclone.org/s3/#leviia) |
| [Liara Object Storage](https://liara.ir/landing/object-storage) | [rclone config](https://rclone.org/s3/#liara-cloud) |
| [Linode Object Storage](https://www.linode.com/products/object-storage/) | [rclone config](https://rclone.org/s3/#linode) |
| [Magalu Object Storage](https://magalu.cloud/object-storage/) | [rclone config](https://rclone.org/s3/#magalu) |
| [MEGA S4 Object Storage](https://mega.io/objectstorage) | [rclone config](https://rclone.org/s3/#mega) |
| [Minio](https://www.minio.io/) | [rclone config](https://rclone.org/s3/#minio) |
| [Outscale](https://en.outscale.com/storage/outscale-object-storage/) | [rclone config](https://rclone.org/s3/#outscale) |
| [OVHcloud](https://www.ovhcloud.com/en/public-cloud/object-storage/) | [rclone config](https://rclone.org/s3/#ovhcloud) |
| [Petabox](https://petabox.io/) | [rclone config](https://rclone.org/s3/#petabox) |
| [Pure Storage FlashBlade](https://www.purestorage.com/products/unstructured-data-storage.html) | [rclone config](https://rclone.org/s3/#pure-storage-flashblade) |
| [Qiniu Cloud Object Storage (Kodo)](https://www.qiniu.com/en/products/kodo) | [rclone config](https://rclone.org/s3/#qiniu) |
| [Rabata Cloud Storage](https://rabata.io) | [rclone config](https://rclone.org/s3/#Rabata) |
| [RackCorp Object Storage](https://www.rackcorp.com/) | [rclone config](https://rclone.org/s3/#RackCorp) |
| [Rclone Serve S3](https://rclone.org/commands/rclone_serve_s3/) | [rclone config](https://rclone.org/s3/#rclone) |
| [Scaleway](https://www.scaleway.com/en/object-storage/) | [rclone config](https://rclone.org/s3/#scaleway) |
| [Seagate Lyve Cloud](https://www.seagate.com/gb/en/services/cloud/storage/) | [rclone config](https://rclone.org/s3/#lyve) |
| SeaweedFS | [rclone config](https://rclone.org/s3/#seaweedfs) |
| [Selectel](https://selectel.ru/services/cloud/storage/) | [rclone config](https://rclone.org/s3/#selectel) |
| [Servercore Object Storage](https://servercore.com/services/object-storage/) | [rclone config](https://rclone.org/s3/#servercore) |
| [Spectra Logic](https://spectralogic.com/blackpearl-nearline-object-gateway) | [rclone config](https://rclone.org/s3/#spectralogic) |
| [Storj](https://storj.io/) | [rclone config](https://rclone.org/s3/#storj) |
| [Synology C2 Object Storage](https://c2.synology.com/en-global/object-storage/overview) | [rclone config](https://rclone.org/s3/#synology-c2) |
| [Tencent Cloud Object Storage (COS)](https://intl.cloud.tencent.com/product/cos) | [rclone config](https://rclone.org/s3/#tencent-cos) |
| [US3](https://www.ucloud.cn/site/product/ufile.html) | [rclone config](https://rclone.org/s3/#us3) |
| [Wasabi](https://wasabi.com/) | [rclone config](https://rclone.org/s3/#wasabi) |
| [Zadara Object Storage](https://www.zadara.com) | [rclone config](https://rclone.org/s3/#zadara) |
| [Zata](https://zata.ai/) | [rclone config](https://rclone.org/s3/#Zata) |

<!-- markdownlint-restore -->

Paths are specified as `remote:bucket` (or `remote:` for the `lsd`
command.)  You may put subdirectories in too, e.g. `remote:bucket/path/to/dir`.

Once you have made a remote (see the provider specific section above)
you can use it like this:

See all buckets

```console
rclone lsd remote:
```

Make a new bucket

```console
rclone mkdir remote:bucket
```

List the contents of a bucket

```console
rclone ls remote:bucket
```

Sync `/home/local/directory` to the remote bucket, deleting any excess
files in the bucket.

```console
rclone sync --interactive /home/local/directory remote:bucket
```

## Configuration

Here is an example of making an s3 configuration for the AWS S3 provider.
Most applies to the other providers as well, any differences are described [below](#providers).

First run

```console
rclone config
```

This will guide you through an interactive setup process.

```text
No remotes found, make a new one\?
n) New remote
s) Set configuration password
q) Quit config
n/s/q> n
name> remote
Type of storage to configure.
Choose a number from below, or type in your own value
[snip]
XX / Amazon S3 Compliant Storage Providers including AWS, ...
   \ "s3"
[snip]
Storage> s3
Choose your S3 provider.
Choose a number from below, or type in your own value
 1 / Amazon Web Services (AWS) S3
   \ "AWS"
 2 / Ceph Object Storage
   \ "Ceph"
 3 / DigitalOcean Spaces
   \ "DigitalOcean"
 4 / Dreamhost DreamObjects
   \ "Dreamhost"
 5 / IBM COS S3
   \ "IBMCOS"
 6 / Minio Object Storage
   \ "Minio"
 7 / Wasabi Object Storage
   \ "Wasabi"
 8 / Any other S3 compatible provider
   \ "Other"
provider> 1
Get AWS credentials from runtime (environment variables or EC2/ECS meta data if no env vars). Only applies if access_key_id and secret_access_key is blank.
Choose a number from below, or type in your own value
 1 / Enter AWS credentials in the next step
   \ "false"
 2 / Get AWS credentials from the environment (env vars or IAM)
   \ "true"
env_auth> 1
AWS Access Key ID - leave blank for anonymous access or runtime credentials.
access_key_id> XXX
AWS Secret Access Key (password) - leave blank for anonymous access or runtime credentials.
secret_access_key> YYY
Region to connect to.
Choose a number from below, or type in your own value
   / The default endpoint - a good choice if you are unsure.
 1 | US Region, Northern Virginia, or Pacific Northwest.
   | Leave location constraint empty.
   \ "us-east-1"
   / US East (Ohio) Region
 2 | Needs location constraint us-east-2.
   \ "us-east-2"
   / US West (Oregon) Region
 3 | Needs location constraint us-west-2.
   \ "us-west-2"
   / US West (Northern California) Region
 4 | Needs location constraint us-west-1.
   \ "us-west-1"
   / Canada (Central) Region
 5 | Needs location constraint ca-central-1.
   \ "ca-central-1"
   / EU (Ireland) Region
 6 | Needs location constraint EU or eu-west-1.
   \ "eu-west-1"
   / EU (London) Region
 7 | Needs location constraint eu-west-2.
   \ "eu-west-2"
   / EU (Frankfurt) Region
 8 | Needs location constraint eu-central-1.
   \ "eu-central-1"
   / Asia Pacific (Singapore) Region
 9 | Needs location constraint ap-southeast-1.
   \ "ap-southeast-1"
   / Asia Pacific (Sydney) Region
10 | Needs location constraint ap-southeast-2.
   \ "ap-southeast-2"
   / Asia Pacific (Tokyo) Region
11 | Needs location constraint ap-northeast-1.
   \ "ap-northeast-1"
   / Asia Pacific (Seoul)
12 | Needs location constraint ap-northeast-2.
   \ "ap-northeast-2"
   / Asia Pacific (Mumbai)
13 | Needs location constraint ap-south-1.
   \ "ap-south-1"
   / Asia Pacific (Hong Kong) Region
14 | Needs location constraint ap-east-1.
   \ "ap-east-1"
   / South America (Sao Paulo) Region
15 | Needs location constraint sa-east-1.
   \ "sa-east-1"
region> 1
Endpoint for S3 API.
Leave blank if using AWS to use the default endpoint for the region.
endpoint>
Location constraint - must be set to match the Region. Used when creating buckets only.
Choose a number from below, or type in your own value
 1 / Empty for US Region, Northern Virginia, or Pacific Northwest.
   \ ""
 2 / US East (Ohio) Region.
   \ "us-east-2"
 3 / US West (Oregon) Region.
   \ "us-west-2"
 4 / US West (Northern California) Region.
   \ "us-west-1"
 5 / Canada (Central) Region.
   \ "ca-central-1"
 6 / EU (Ireland) Region.
   \ "eu-west-1"
 7 / EU (London) Region.
   \ "eu-west-2"
 8 / EU Region.
   \ "EU"
 9 / Asia Pacific (Singapore) Region.
   \ "ap-southeast-1"
10 / Asia Pacific (Sydney) Region.
   \ "ap-southeast-2"
11 / Asia Pacific (Tokyo) Region.
   \ "ap-northeast-1"
12 / Asia Pacific (Seoul)
   \ "ap-northeast-2"
13 / Asia Pacific (Mumbai)
   \ "ap-south-1"
14 / Asia Pacific (Hong Kong)
   \ "ap-east-1"
15 / South America (Sao Paulo) Region.
   \ "sa-east-1"
location_constraint> 1
Canned ACL used when creating buckets and/or storing objects in S3.
For more info visit https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl
Choose a number from below, or type in your own value
 1 / Owner gets FULL_CONTROL. No one else has access rights (default).
   \ "private"
 2 / Owner gets FULL_CONTROL. The AllUsers group gets READ access.
   \ "public-read"
   / Owner gets FULL_CONTROL. The AllUsers group gets READ and WRITE access.
 3 | Granting this on a bucket is generally not recommended.
   \ "public-read-write"
 4 / Owner gets FULL_CONTROL. The AuthenticatedUsers group gets READ access.
   \ "authenticated-read"
   / Object owner gets FULL_CONTROL. Bucket owner gets READ access.
 5 | If you specify this canned ACL when creating a bucket, Amazon S3 ignores it.
   \ "bucket-owner-read"
   / Both the object owner and the bucket owner get FULL_CONTROL over the object.
 6 | If you specify this canned ACL when creating a bucket, Amazon S3 ignores it.
   \ "bucket-owner-full-control"
acl> 1
The server-side encryption algorithm used when storing this object in S3.
Choose a number from below, or type in your own value
 1 / None
   \ ""
 2 / AES256
   \ "AES256"
server_side_encryption> 1
The storage class to use when storing objects in S3.
Choose a number from below, or type in your own value
 1 / Default
   \ ""
 2 / Standard storage class
   \ "STANDARD"
 3 / Reduced redundancy storage class
   \ "REDUCED_REDUNDANCY"
 4 / Standard Infrequent Access storage class
   \ "STANDARD_IA"
 5 / One Zone Infrequent Access storage class
   \ "ONEZONE_IA"
 6 / Glacier Flexible Retrieval storage class
   \ "GLACIER"
 7 / Glacier Deep Archive storage class
   \ "DEEP_ARCHIVE"
 8 / Intelligent-Tiering storage class
   \ "INTELLIGENT_TIERING"
 9 / Glacier Instant Retrieval storage class
   \ "GLACIER_IR"
storage_class> 1
Remote config
Configuration complete.
Options:
- type: s3
- provider: AWS
- env_auth: false
- access_key_id: XXX
- secret_access_key: YYY
- region: us-east-1
- endpoint:
- location_constraint:
- acl: private
- server_side_encryption:
- storage_class:
Keep this "remote" remote?
y) Yes this is OK
e) Edit this remote
d) Delete this remote
y/e/d>
```

