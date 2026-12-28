const r = require("child_process").spawnSync(process.execPath, [require("path").join(__dirname, "../alat/inggris.mjs"), "--cek"], { stdio: "inherit" }); process.exit(r.status);
