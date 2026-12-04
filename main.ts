const fs = await import("node:fs");
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; fs.mkdirSync(dest, { recursive: true }); fs.writeFileSync(dest + "/entry.txt", "One star. He ends every call with 'great work, team!' The colleague sitting on his keyboard — me — has never been thanked once.");
