# شرح مهارة: dos-verify-done-claims

## الاسم والعنوان
- مجلد المهارة: `skills/dos-verify-done-claims/`
- العنوان: Verify done-claims against ground truth, not the agent's word
- الترتيب في الفهرس العام: 1461 من 4628

## وش تسوي هذه المهارة؟
Before accepting an agent's 'done / shipped / fixed' claim, verify it against ground truth (git ancestry + the commit's own diff) using the DOS kernel's `dos verify` and `dos commit-audit` — never the agent's own narration.

## الشرح الكامل بالتفصيل
الشرح التفصيلي الكامل، ومتى تُستخدم المهارة، وخطواتها، وقواعدها، موجود في ملف `SKILL.md` داخل هذا المجلد نفسه، وهو الملف الأساسي الذي يقرأه الوكيل عند تفعيل المهارة. ملف `skill.yaml` (إن وجد) فيه بيانات التسجيل والاكتشاف.

## ملفات هذه المهارة (1 ملف)
- `SKILL.md`

## ملاحظة أمان
السكربتات المرفقة (إن وجدت) منسوخة كما هي ولم تُشغَّل أثناء بناء هذه الحزمة. لا تشغّل أي سكربت إلا بعد مراجعته.
