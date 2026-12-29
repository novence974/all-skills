# شرح مهارة: pre-ship-gate

## الاسم والعنوان
- مجلد المهارة: `skills/pre-ship-gate/`
- العنوان: Pre-Ship Gate
- الترتيب في الفهرس العام: 3234 من 4628

## وش تسوي هذه المهارة؟
A ship gate that runs before any production deploy: checks the silent failure modes that make a deploy 'succeed' while prod stays broken, then verifies the live revision instead of trusting deploy output.

## الشرح الكامل بالتفصيل
الشرح التفصيلي الكامل، ومتى تُستخدم المهارة، وخطواتها، وقواعدها، موجود في ملف `SKILL.md` داخل هذا المجلد نفسه، وهو الملف الأساسي الذي يقرأه الوكيل عند تفعيل المهارة. ملف `skill.yaml` (إن وجد) فيه بيانات التسجيل والاكتشاف.

## ملفات هذه المهارة (1 ملف)
- `SKILL.md`

## ملاحظة أمان
السكربتات المرفقة (إن وجدت) منسوخة كما هي ولم تُشغَّل أثناء بناء هذه الحزمة. لا تشغّل أي سكربت إلا بعد مراجعته.
