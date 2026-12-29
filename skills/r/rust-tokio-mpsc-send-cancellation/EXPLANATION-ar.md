# شرح مهارة: rust-tokio-mpsc-send-cancellation

## الاسم والعنوان
- مجلد المهارة: `skills/rust-tokio-mpsc-send-cancellation/`
- العنوان: Rust Tokio mpsc send cancellation
- الترتيب في الفهرس العام: 3609 من 4628

## وش تسوي هذه المهارة؟
Keep an owned message when a Tokio mpsc send loses a select race. Reserve capacity first and verify retry and receiver closure behavior.

## الشرح الكامل بالتفصيل
الشرح التفصيلي الكامل، ومتى تُستخدم المهارة، وخطواتها، وقواعدها، موجود في ملف `SKILL.md` داخل هذا المجلد نفسه، وهو الملف الأساسي الذي يقرأه الوكيل عند تفعيل المهارة. ملف `skill.yaml` (إن وجد) فيه بيانات التسجيل والاكتشاف.

## ملفات هذه المهارة (2 ملف)
- `SKILL.md`
- `references/keep-the-message-on-cancel.md`

## ملاحظة أمان
السكربتات المرفقة (إن وجدت) منسوخة كما هي ولم تُشغَّل أثناء بناء هذه الحزمة. لا تشغّل أي سكربت إلا بعد مراجعته.
