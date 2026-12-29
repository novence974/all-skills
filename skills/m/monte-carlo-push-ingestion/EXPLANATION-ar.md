# شرح مهارة: monte-carlo-push-ingestion

## الاسم والعنوان
- مجلد المهارة: `skills/monte-carlo-push-ingestion/`
- العنوان: Monte Carlo Push Ingestion
- الترتيب في الفهرس العام: 2765 من 4628

## وش تسوي هذه المهارة؟
Review and adapt warehouse metadata, lineage and query-log collection templates for an explicitly authorized Monte Carlo destination.

## الشرح الكامل بالتفصيل
الشرح التفصيلي الكامل، ومتى تُستخدم المهارة، وخطواتها، وقواعدها، موجود في ملف `SKILL.md` داخل هذا المجلد نفسه، وهو الملف الأساسي الذي يقرأه الوكيل عند تفعيل المهارة. ملف `skill.yaml` (إن وجد) فيه بيانات التسجيل والاكتشاف.

## ملفات هذه المهارة (70 ملف)
- `LICENSE`
- `SKILL.md`
- `references/anomaly-detection.md`
- `references/custom-lineage.md`
- `references/direct-http-api.md`
- `references/prerequisites.md`
- `references/push-lineage.md`
- `references/push-metadata.md`
- `references/push-query-logs.md`
- `references/validation.md`
- `scripts/sample_verify.py`
- `scripts/test_template_sdk_usage.py`
- `scripts/test_template_security_guards.py`
- `scripts/templates/bigquery/_safe_paths.py`
- `scripts/templates/bigquery/collect_and_push_lineage.py`
- `scripts/templates/bigquery/collect_and_push_metadata.py`
- `scripts/templates/bigquery/collect_and_push_query_logs.py`
- `scripts/templates/bigquery/collect_lineage.py`
- `scripts/templates/bigquery/collect_metadata.py`
- `scripts/templates/bigquery/collect_query_logs.py`
- `scripts/templates/bigquery/push_lineage.py`
- `scripts/templates/bigquery/push_metadata.py`
- `scripts/templates/bigquery/push_query_logs.py`
- `scripts/templates/bigquery-iceberg/_safe_paths.py`
- `scripts/templates/bigquery-iceberg/collect_and_push_metadata.py`
- `scripts/templates/bigquery-iceberg/collect_and_push_query_logs.py`
- `scripts/templates/bigquery-iceberg/collect_metadata.py`
- `scripts/templates/bigquery-iceberg/collect_query_logs.py`
- `scripts/templates/bigquery-iceberg/push_metadata.py`
- `scripts/templates/bigquery-iceberg/push_query_logs.py`
- `scripts/templates/databricks/_safe_paths.py`
- `scripts/templates/databricks/collect_and_push_lineage.py`
- `scripts/templates/databricks/collect_and_push_metadata.py`
- `scripts/templates/databricks/collect_and_push_query_logs.py`
- `scripts/templates/databricks/collect_lineage.py`
- `scripts/templates/databricks/collect_metadata.py`
- `scripts/templates/databricks/collect_query_logs.py`
- `scripts/templates/databricks/push_lineage.py`
- `scripts/templates/databricks/push_metadata.py`
- `scripts/templates/databricks/push_query_logs.py`
- `scripts/templates/hive/_safe_paths.py`
- `scripts/templates/hive/collect_and_push_lineage.py`
- `scripts/templates/hive/collect_and_push_metadata.py`
- `scripts/templates/hive/collect_and_push_query_logs.py`
- `scripts/templates/hive/collect_lineage.py`
- `scripts/templates/hive/collect_metadata.py`
- `scripts/templates/hive/collect_query_logs.py`
- `scripts/templates/hive/push_lineage.py`
- `scripts/templates/hive/push_metadata.py`
- `scripts/templates/hive/push_query_logs.py`
- `scripts/templates/redshift/_safe_paths.py`
- `scripts/templates/redshift/collect_and_push_lineage.py`
- `scripts/templates/redshift/collect_and_push_metadata.py`
- `scripts/templates/redshift/collect_and_push_query_logs.py`
- `scripts/templates/redshift/collect_lineage.py`
- `scripts/templates/redshift/collect_metadata.py`
- `scripts/templates/redshift/collect_query_logs.py`
- `scripts/templates/redshift/push_lineage.py`
- `scripts/templates/redshift/push_metadata.py`
- `scripts/templates/redshift/push_query_logs.py`
- `scripts/templates/snowflake/_safe_paths.py`
- `scripts/templates/snowflake/collect_and_push_lineage.py`
- `scripts/templates/snowflake/collect_and_push_metadata.py`
- `scripts/templates/snowflake/collect_and_push_query_logs.py`
- `scripts/templates/snowflake/collect_lineage.py`
- `scripts/templates/snowflake/collect_metadata.py`
- `scripts/templates/snowflake/collect_query_logs.py`
- `scripts/templates/snowflake/push_lineage.py`
- `scripts/templates/snowflake/push_metadata.py`
- `scripts/templates/snowflake/push_query_logs.py`

## ملاحظة أمان
السكربتات المرفقة (إن وجدت) منسوخة كما هي ولم تُشغَّل أثناء بناء هذه الحزمة. لا تشغّل أي سكربت إلا بعد مراجعته.
