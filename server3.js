// Simulate a long-running process using a setInterval
console.log('Server 2 is running and waiting for tasks...');

// Simulate job processing function
const executeJob = (jobData) => {
  console.log('Executing job with data:', jobData);
};

// Set an interval to simulate periodic jobs being added
let jobCount = 0;
const jobInterval = setInterval(() => {
  jobCount++;
  console.log(`Job #${jobCount} is being processed...`);

  // Simulate job execution
  executeJob(`Data for job #${jobCount}`);

  // Simulate job completion after 2 seconds
  setTimeout(() => {
    console.log(`Job #${jobCount} completed.`);
  }, 2000);

  // Stop the process gracefully after 10 jobs (for demo purpose)
//   if (jobCount >= 10) {
//     clearInterval(jobInterval);  // Stop the interval (No more jobs)
//     console.log('No more jobs, shutting down...');
//     process.exit(0);  // Exit the process gracefully
//   }

}, 3000); // Simulate a new job every 3 seconds

// Handle termination signals for graceful shutdown
process.on('SIGINT', () => {
  console.log('Received SIGINT (Ctrl+C). Gracefully shutting down...');
  clearInterval(jobInterval);  // Clear the job interval
  process.exit(0);  // Exit the process gracefully
});

process.on('SIGTERM', () => {
  console.log('Received SIGTERM. Gracefully shutting down...');
  clearInterval(jobInterval);  // Clear the job interval
  process.exit(0);  // Exit the process gracefully
});
