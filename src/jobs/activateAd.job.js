import { boss } from "../lib/pgBoss.js";
import { pool } from "../lib/db.js";

export async function registerActivateJobWorker() {
	await boss.work("activate-jobAd", async (job) => {
        console.log(job)
        const jobId = job[0].data?.jobId;
        console.log(jobId)

        console.log("test przełącz")
		if (!jobId) {
			throw new Error("Missing jobId in job data");
		}

		const result = await pool.query(
			"UPDATE jobs SET is_active = true WHERE id = $1 AND is_active = false",
			[jobId]
		);

		if (result.rowCount === 0) {
			console.log(
				`⚠️ JobAd ${jobId} already inactive or not found (retry: ${job.retryCount})`
			);
			return;
		}
		console.log("🟢 Aktywuję ogłoszenie: ", jobId);
	});
}
