# S3 standard options: location, ACL, encryption, storage class

Detail for `references/providers/s3.md`. Generated location-constraint, ACL, server-side-encryption, KMS key, storage-class, and IBM key options. Bundled upstream snapshot: verify against `rclone version`, `rclone help backend s3`, and provider docs before relying on endpoints, defaults, prices, or workarounds. Keys shown are placeholders. Root-relative links refer to https://rclone.org/ and fragment links to anchors on https://rclone.org/s3/, not to files here. Where a setup transcript and the generated options differ, prefer `rclone help backend s3` and the generated options, and verify with the provider.

#### --s3-location-constraint

Location constraint - must be set to match the Region.

Leave blank if not sure. Used when creating buckets only.

Properties:

- Config:      location_constraint
- Env Var:     RCLONE_S3_LOCATION_CONSTRAINT
- Provider:    AWS,ArvanCloud,Ceph,ChinaMobile,DigitalOcean,Dreamhost,Exaba,GCS,Hetzner,IBMCOS,LyveCloud,Minio,Netease,Qiniu,Rabata,RackCorp,SeaweedFS,Synology,Wasabi,Zata,Other
- Type:        string
- Required:    false
- Examples:
  - ""
    - Empty for US Region, Northern Virginia, or Pacific Northwest
    - Provider: AWS
  - "us-east-2"
    - US East (Ohio) Region
    - Provider: AWS
  - "us-west-1"
    - US West (Northern California) Region
    - Provider: AWS
  - "us-west-2"
    - US West (Oregon) Region
    - Provider: AWS
  - "ca-central-1"
    - Canada (Central) Region
    - Provider: AWS
  - "eu-west-1"
    - EU (Ireland) Region
    - Provider: AWS
  - "eu-west-2"
    - EU (London) Region
    - Provider: AWS
  - "eu-west-3"
    - EU (Paris) Region
    - Provider: AWS
  - "eu-north-1"
    - EU (Stockholm) Region
    - Provider: AWS
  - "eu-south-1"
    - EU (Milan) Region
    - Provider: AWS
  - "EU"
    - EU Region
    - Provider: AWS
  - "ap-southeast-1"
    - Asia Pacific (Singapore) Region
    - Provider: AWS
  - "ap-southeast-2"
    - Asia Pacific (Sydney) Region
    - Provider: AWS
  - "ap-northeast-1"
    - Asia Pacific (Tokyo) Region
    - Provider: AWS
  - "ap-northeast-2"
    - Asia Pacific (Seoul) Region
    - Provider: AWS
  - "ap-northeast-3"
    - Asia Pacific (Osaka-Local) Region
    - Provider: AWS
  - "ap-south-1"
    - Asia Pacific (Mumbai) Region
    - Provider: AWS
  - "ap-east-1"
    - Asia Pacific (Hong Kong) Region
    - Provider: AWS
  - "sa-east-1"
    - South America (Sao Paulo) Region
    - Provider: AWS
  - "il-central-1"
    - Israel (Tel Aviv) Region
    - Provider: AWS
  - "me-south-1"
    - Middle East (Bahrain) Region
    - Provider: AWS
  - "af-south-1"
    - Africa (Cape Town) Region
    - Provider: AWS
  - "cn-north-1"
    - China (Beijing) Region
    - Provider: AWS
  - "cn-northwest-1"
    - China (Ningxia) Region
    - Provider: AWS
  - "us-gov-east-1"
    - AWS GovCloud (US-East) Region
    - Provider: AWS
  - "us-gov-west-1"
    - AWS GovCloud (US) Region
    - Provider: AWS
  - "ir-thr-at1"
    - Tehran Iran (Simin)
    - Provider: ArvanCloud
  - "ir-tbz-sh1"
    - Tabriz Iran (Shahriar)
    - Provider: ArvanCloud
  - "wuxi1"
    - East China (Suzhou)
    - Provider: ChinaMobile
  - "jinan1"
    - East China (Jinan)
    - Provider: ChinaMobile
  - "ningbo1"
    - East China (Hangzhou)
    - Provider: ChinaMobile
  - "shanghai1"
    - East China (Shanghai-1)
    - Provider: ChinaMobile
  - "zhengzhou1"
    - Central China (Zhengzhou)
    - Provider: ChinaMobile
  - "hunan1"
    - Central China (Changsha-1)
    - Provider: ChinaMobile
  - "zhuzhou1"
    - Central China (Changsha-2)
    - Provider: ChinaMobile
  - "guangzhou1"
    - South China (Guangzhou-2)
    - Provider: ChinaMobile
  - "dongguan1"
    - South China (Guangzhou-3)
    - Provider: ChinaMobile
  - "beijing1"
    - North China (Beijing-1)
    - Provider: ChinaMobile
  - "beijing2"
    - North China (Beijing-2)
    - Provider: ChinaMobile
  - "beijing4"
    - North China (Beijing-3)
    - Provider: ChinaMobile
  - "huhehaote1"
    - North China (Huhehaote)
    - Provider: ChinaMobile
  - "chengdu1"
    - Southwest China (Chengdu)
    - Provider: ChinaMobile
  - "chongqing1"
    - Southwest China (Chongqing)
    - Provider: ChinaMobile
  - "guiyang1"
    - Southwest China (Guiyang)
    - Provider: ChinaMobile
  - "xian1"
    - Northwest China (Xian)
    - Provider: ChinaMobile
  - "yunnan"
    - Yunnan China (Kunming)
    - Provider: ChinaMobile
  - "yunnan2"
    - Yunnan China (Kunming-2)
    - Provider: ChinaMobile
  - "tianjin1"
    - Tianjin China (Tianjin)
    - Provider: ChinaMobile
  - "jilin1"
    - Jilin China (Changchun)
    - Provider: ChinaMobile
  - "hubei1"
    - Hubei China (Xiangyan)
    - Provider: ChinaMobile
  - "jiangxi1"
    - Jiangxi China (Nanchang)
    - Provider: ChinaMobile
  - "gansu1"
    - Gansu China (Lanzhou)
    - Provider: ChinaMobile
  - "shanxi1"
    - Shanxi China (Taiyuan)
    - Provider: ChinaMobile
  - "liaoning1"
    - Liaoning China (Shenyang)
    - Provider: ChinaMobile
  - "hebei1"
    - Hebei China (Shijiazhuang)
    - Provider: ChinaMobile
  - "fujian1"
    - Fujian China (Xiamen)
    - Provider: ChinaMobile
  - "guangxi1"
    - Guangxi China (Nanning)
    - Provider: ChinaMobile
  - "anhui1"
    - Anhui China (Huainan)
    - Provider: ChinaMobile
  - "us-standard"
    - US Cross Region Standard
    - Provider: IBMCOS
  - "us-vault"
    - US Cross Region Vault
    - Provider: IBMCOS
  - "us-cold"
    - US Cross Region Cold
    - Provider: IBMCOS
  - "us-flex"
    - US Cross Region Flex
    - Provider: IBMCOS
  - "us-east-standard"
    - US East Region Standard
    - Provider: IBMCOS
  - "us-east-vault"
    - US East Region Vault
    - Provider: IBMCOS
  - "us-east-cold"
    - US East Region Cold
    - Provider: IBMCOS
  - "us-east-flex"
    - US East Region Flex
    - Provider: IBMCOS
  - "us-south-standard"
    - US South Region Standard
    - Provider: IBMCOS
  - "us-south-vault"
    - US South Region Vault
    - Provider: IBMCOS
  - "us-south-cold"
    - US South Region Cold
    - Provider: IBMCOS
  - "us-south-flex"
    - US South Region Flex
    - Provider: IBMCOS
  - "eu-standard"
    - EU Cross Region Standard
    - Provider: IBMCOS
  - "eu-vault"
    - EU Cross Region Vault
    - Provider: IBMCOS
  - "eu-cold"
    - EU Cross Region Cold
    - Provider: IBMCOS
  - "eu-flex"
    - EU Cross Region Flex
    - Provider: IBMCOS
  - "eu-gb-standard"
    - Great Britain Standard
    - Provider: IBMCOS
  - "eu-gb-vault"
    - Great Britain Vault
    - Provider: IBMCOS
  - "eu-gb-cold"
    - Great Britain Cold
    - Provider: IBMCOS
  - "eu-gb-flex"
    - Great Britain Flex
    - Provider: IBMCOS
  - "ap-standard"
    - APAC Standard
    - Provider: IBMCOS
  - "ap-vault"
    - APAC Vault
    - Provider: IBMCOS
  - "ap-cold"
    - APAC Cold
    - Provider: IBMCOS
  - "ap-flex"
    - APAC Flex
    - Provider: IBMCOS
  - "mel01-standard"
    - Melbourne Standard
    - Provider: IBMCOS
  - "mel01-vault"
    - Melbourne Vault
    - Provider: IBMCOS
  - "mel01-cold"
    - Melbourne Cold
    - Provider: IBMCOS
  - "mel01-flex"
    - Melbourne Flex
    - Provider: IBMCOS
  - "tor01-standard"
    - Toronto Standard
    - Provider: IBMCOS
  - "tor01-vault"
    - Toronto Vault
    - Provider: IBMCOS
  - "tor01-cold"
    - Toronto Cold
    - Provider: IBMCOS
  - "tor01-flex"
    - Toronto Flex
    - Provider: IBMCOS
  - "cn-east-1"
    - East China Region 1
    - Provider: Qiniu
  - "cn-east-2"
    - East China Region 2
    - Provider: Qiniu
  - "cn-north-1"
    - North China Region 1
    - Provider: Qiniu
  - "cn-south-1"
    - South China Region 1
    - Provider: Qiniu
  - "us-north-1"
    - North America Region 1
    - Provider: Qiniu
  - "ap-southeast-1"
    - Southeast Asia Region 1
    - Provider: Qiniu
  - "ap-northeast-1"
    - Northeast Asia Region 1
    - Provider: Qiniu
  - "us-east-1"
    - US East (N. Virginia)
    - Provider: Rabata
  - "eu-west-1"
    - EU (Ireland)
    - Provider: Rabata
  - "eu-west-2"
    - EU (London)
    - Provider: Rabata
  - "global"
    - Global CDN Region
    - Provider: RackCorp
  - "au"
    - Australia (All locations)
    - Provider: RackCorp
  - "au-nsw"
    - NSW (Australia) Region
    - Provider: RackCorp
  - "au-qld"
    - QLD (Australia) Region
    - Provider: RackCorp
  - "au-vic"
    - VIC (Australia) Region
    - Provider: RackCorp
  - "au-wa"
    - Perth (Australia) Region
    - Provider: RackCorp
  - "ph"
    - Manila (Philippines) Region
    - Provider: RackCorp
  - "th"
    - Bangkok (Thailand) Region
    - Provider: RackCorp
  - "hk"
    - HK (Hong Kong) Region
    - Provider: RackCorp
  - "mn"
    - Ulaanbaatar (Mongolia) Region
    - Provider: RackCorp
  - "kg"
    - Bishkek (Kyrgyzstan) Region
    - Provider: RackCorp
  - "id"
    - Jakarta (Indonesia) Region
    - Provider: RackCorp
  - "jp"
    - Tokyo (Japan) Region
    - Provider: RackCorp
  - "sg"
    - SG (Singapore) Region
    - Provider: RackCorp
  - "de"
    - Frankfurt (Germany) Region
    - Provider: RackCorp
  - "us"
    - USA (AnyCast) Region
    - Provider: RackCorp
  - "us-east-1"
    - New York (USA) Region
    - Provider: RackCorp
  - "us-west-1"
    - Fremont (USA) Region
    - Provider: RackCorp
  - "nz"
    - Auckland (New Zealand) Region
    - Provider: RackCorp

#### --s3-acl

Canned ACL used when creating buckets and storing or copying objects.

This ACL is used for creating objects and if bucket_acl isn't set, for creating buckets too.

For more info visit https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl

Note that this ACL is applied when server-side copying objects as S3
doesn't copy the ACL from the source but rather writes a fresh one.

If the acl is an empty string then no X-Amz-Acl: header is added and
the default (private) will be used.


Properties:

- Config:      acl
- Env Var:     RCLONE_S3_ACL
- Provider:    AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,ChinaMobile,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IBMCOS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
- Type:        string
- Required:    false
- Examples:
  - "private"
    - Owner gets FULL_CONTROL.
    - No one else has access rights (default).
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,ChinaMobile,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,Wasabi,Zata,Other
  - "public-read"
    - Owner gets FULL_CONTROL.
    - The AllUsers group gets READ access.
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,ChinaMobile,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
  - "public-read-write"
    - Owner gets FULL_CONTROL.
    - The AllUsers group gets READ and WRITE access.
    - Granting this on a bucket is generally not recommended.
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,ChinaMobile,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
  - "authenticated-read"
    - Owner gets FULL_CONTROL.
    - The AuthenticatedUsers group gets READ access.
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,ChinaMobile,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
  - "bucket-owner-read"
    - Object owner gets FULL_CONTROL.
    - Bucket owner gets READ access.
    - If you specify this canned ACL when creating a bucket, Amazon S3 ignores it.
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
  - "bucket-owner-full-control"
    - Both the object owner and the bucket owner get FULL_CONTROL over the object.
    - If you specify this canned ACL when creating a bucket, Amazon S3 ignores it.
    - Provider: AWS,Alibaba,ArvanCloud,BizflyCloud,Ceph,Cubbit,DigitalOcean,Dreamhost,Exaba,FileLu,GCS,Hetzner,HuaweiOBS,IDrive,Intercolo,IONOS,Leviia,Liara,Linode,LyveCloud,Magalu,Minio,Netease,Outscale,OVHcloud,Petabox,Qiniu,RackCorp,Scaleway,SeaweedFS,TencentCOS,Wasabi,Zata,Other
  - "private"
    - Owner gets FULL_CONTROL.
    - No one else has access rights (default).
    - This acl is available on IBM Cloud (Infra), IBM Cloud (Storage), On-Premise COS.
    - Provider: IBMCOS
  - "public-read"
    - Owner gets FULL_CONTROL.
    - The AllUsers group gets READ access.
    - This acl is available on IBM Cloud (Infra), IBM Cloud (Storage), On-Premise IBM COS.
    - Provider: IBMCOS
  - "public-read-write"
    - Owner gets FULL_CONTROL.
    - The AllUsers group gets READ and WRITE access.
    - This acl is available on IBM Cloud (Infra), On-Premise IBM COS.
    - Provider: IBMCOS
  - "authenticated-read"
    - Owner gets FULL_CONTROL.
    - The AuthenticatedUsers group gets READ access.
    - Not supported on Buckets.
    - This acl is available on IBM Cloud (Infra) and On-Premise IBM COS.
    - Provider: IBMCOS
  - "default"
    - Owner gets Full_CONTROL.
    - No one else has access rights (default).
    - Provider: TencentCOS

#### --s3-server-side-encryption

The server-side encryption algorithm requested when storing this object in S3.
An empty value sends no explicit choice; the bucket/provider default still applies
(AWS S3 encrypts new objects by default). It does not mean encryption is disabled.

Properties:

- Config:      server_side_encryption
- Env Var:     RCLONE_S3_SERVER_SIDE_ENCRYPTION
- Provider:    AWS,Ceph,ChinaMobile,Minio
- Type:        string
- Required:    false
- Examples:
  - ""
    - None
    - Provider: AWS,Ceph,ChinaMobile,Minio
  - "AES256"
    - AES256
    - Provider: AWS,Ceph,ChinaMobile,Minio
  - "aws:kms"
    - aws:kms
    - Provider: AWS,Ceph,Minio

#### --s3-sse-kms-key-id

If using KMS ID you must provide the ARN of Key.

Properties:

- Config:      sse_kms_key_id
- Env Var:     RCLONE_S3_SSE_KMS_KEY_ID
- Provider:    AWS,Ceph,Minio
- Type:        string
- Required:    false
- Examples:
  - ""
    - None
  - "arn:aws:kms:us-east-1:*"
    - arn:aws:kms:*

#### --s3-storage-class

The storage class to use when storing new objects in S3.

Properties:

- Config:      storage_class
- Env Var:     RCLONE_S3_STORAGE_CLASS
- Provider:    AWS,Alibaba,ArvanCloud,ChinaMobile,Liara,Magalu,Qiniu,Scaleway,TencentCOS
- Type:        string
- Required:    false
- Examples:
  - ""
    - Default
    - Provider: AWS,Alibaba,ChinaMobile,TencentCOS
  - "STANDARD"
    - Standard storage class
    - Provider: AWS,Alibaba,ArvanCloud,ChinaMobile,Liara,Magalu,Qiniu,TencentCOS
  - "REDUCED_REDUNDANCY"
    - Reduced redundancy storage class
    - Provider: AWS
  - "STANDARD_IA"
    - Standard Infrequent Access storage class
    - Provider: AWS
  - "ONEZONE_IA"
    - One Zone Infrequent Access storage class
    - Provider: AWS
  - "GLACIER"
    - Glacier Flexible Retrieval storage class
    - Provider: AWS
  - "DEEP_ARCHIVE"
    - Glacier Deep Archive storage class
    - Provider: AWS
  - "INTELLIGENT_TIERING"
    - Intelligent-Tiering storage class
    - Provider: AWS
  - "GLACIER_IR"
    - Glacier Instant Retrieval storage class
    - Provider: AWS,Magalu
  - "GLACIER"
    - Archive storage mode
    - Provider: Alibaba,ChinaMobile,Qiniu
  - "STANDARD_IA"
    - Infrequent access storage mode
    - Provider: Alibaba,ChinaMobile,TencentCOS
  - "LINE"
    - Infrequent access storage mode
    - Provider: Qiniu
  - "DEEP_ARCHIVE"
    - Deep archive storage mode
    - Provider: Qiniu
  - ""
    - Default.
    - Provider: Scaleway
  - "STANDARD"
    - The Standard class for any upload.
    - Suitable for on-demand content like streaming or CDN.
    - Available in all regions.
    - Provider: Scaleway
  - "GLACIER"
    - Archived storage.
    - Prices are lower, but it needs to be restored first to be accessed.
    - Available in FR-PAR and NL-AMS regions.
    - Provider: Scaleway
  - "ONEZONE_IA"
    - One Zone - Infrequent Access.
    - A good choice for storing secondary backup copies or easily re-creatable data.
    - Available in the FR-PAR region only.
    - Provider: Scaleway
  - "ARCHIVE"
    - Archive storage mode
    - Provider: TencentCOS

#### --s3-ibm-api-key

IBM API Key to be used to obtain IAM token

Properties:

- Config:      ibm_api_key
- Env Var:     RCLONE_S3_IBM_API_KEY
- Provider:    IBMCOS
- Type:        string
- Required:    false

#### --s3-ibm-resource-instance-id

IBM service instance id

Properties:

- Config:      ibm_resource_instance_id
- Env Var:     RCLONE_S3_IBM_RESOURCE_INSTANCE_ID
- Provider:    IBMCOS
- Type:        string
- Required:    false

