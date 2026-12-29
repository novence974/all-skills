# مستودع حقيقي لكل مهارة

كل مهارة لها مستودع عام خاص فيها: `novence974/skill-<name>`، والموقع يربط زر
الكود وClone به مباشرة. الإنشاء والمزامنة تتم بسكربت
`scripts/sync-skill-repos.mjs` لأنه يحتاج توكن صاحب الحساب؛ تكامل Muse
لا يملك صلاحية إنشاء مستودعات (403).

## التفعيل (مرة واحدة)
1. أنشئ Fine-grained PAT من إعدادات GitHub: Repository access = All repositories،
   وPermissions: Administration = Read and write، Contents = Read and write.
2. في مستودع `4628-skills`: Settings ثم Secrets and variables ثم Actions،
   أضف سرًا اسمه `SKILL_REPOS_TOKEN` وقيمته التوكن.
3. من تبويب Actions شغّل **Sync skill repositories** على دفعات
   (offset/limit)، مثلًا 200 مهارة كل مرة، حتى تكتمل 4,627.
   السكربت قابل للاستئناف ويتخطى المستودعات المطابقة وينتظر عند حد المعدل.

أو محليًا: `GH_TOKEN=<token> node scripts/sync-skill-repos.mjs --offset 0 --limit 200`

## ملف الـWorkflow
التكامل لا يستطيع رفع ملفات `.github/workflows`، أنشئ الملف
`.github/workflows/sync-skill-repos.yml` من واجهة GitHub والصق:

```yaml
name: Sync skill repositories
on:
  workflow_dispatch:
    inputs:
      offset: { description: "Start at skill index", default: "0" }
      limit: { description: "How many skills this run", default: "200" }
jobs:
  sync:
    runs-on: ubuntu-latest
    timeout-minutes: 350
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - name: Create/update one repository per skill
        env:
          GH_TOKEN: ${{ secrets.SKILL_REPOS_TOKEN }}
        run: node scripts/sync-skill-repos.mjs --offset ${{ inputs.offset }} --limit ${{ inputs.limit }}
```
