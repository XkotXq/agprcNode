import { boss } from "./lib/pgBoss.js";
import { registerDeactivateJobWorker } from "./jobs/deactivateAd.job.js";
import { registerActivateJobWorker } from "./jobs/activateAd.job.js";

async function start() {
	await boss.start();
	console.log("🟢 pg-boss started");

	await boss.createQueue("deactivate-jobAd");
	await boss.createQueue("activate-jobAd");
  
	await registerDeactivateJobWorker();
	await registerActivateJobWorker();

	console.log("🟢 Workers registered");
}

start().catch((err) => {
	console.error("🔴 fatal error", err);
	process.exit(1);
});
