# شرح مهارة: rust-child-stdin-eof

## الاسم والعنوان
- مجلد المهارة: `skills/rust-child-stdin-eof/`
- العنوان: Rust child process stdin EOF
- الترتيب في الفهرس العام: 3582 من 4628

## وش تسوي هذه المهارة؟
Fix Rust child processes that wait for EOF after the parent takes ChildStdin. Close the owned write pipe and verify process exit and captured output.

## الشرح الكامل بالتفصيل
الشرح التفصيلي الكامل، ومتى تُستخدم المهارة، وخطواتها، وقواعدها، موجود في ملف `SKILL.md` داخل هذا المجلد نفسه، وهو الملف الأساسي الذي يقرأه الوكيل عند تفعيل المهارة. ملف `skill.yaml` (إن وجد) فيه بيانات التسجيل والاكتشاف.

## ملفات هذه المهارة (2 ملف)
- `SKILL.md`
- `references/close-a-taken-child-pipe.md`

## ملاحظة أمان
السكربتات المرفقة (إن وجدت) منسوخة كما هي ولم تُشغَّل أثناء بناء هذه الحزمة. لا تشغّل أي سكربت إلا بعد مراجعته.
