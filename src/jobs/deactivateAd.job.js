import { boss } from "../lib/pgBoss.js";
import { pool } from "../lib/db.js";

export async function registerDeactivateJobWorker() {
	await boss.work("deactivate-jobAd", async (job) => {
		const jobId = job[0].data?.jobId;
		console.log("test wyłącz");

		if (!jobId) {
			throw new Error("Missing jobId in job data");
		}

		const result = await pool.query(
			"UPDATE jobs SET is_active = false WHERE id = $1 AND is_active = true",
			[jobId]
		);

		if (result.rowCount === 0) {
			console.log(
				`⚠️ JobAd ${jobId} already inactive or not found (retry: ${job.retryCount})`
			);
			return;
		}

		console.log(
			`🔴 Dezaktywuję ogłoszenie: ${jobId} (retry: ${job.retryCount})`
		);
	});
}
