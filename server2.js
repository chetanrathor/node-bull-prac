// server2.js

const Bull = require('bull');
const Redis = require('ioredis');
const dotenv = require('dotenv');
dotenv.config()
// Create a new Bull queue (jobsQueue)
const jobQueue = new Bull('jobs', {
  redis: {
    host:process.env.REDIS_HOST, // Your Redis host
    port: process.env.REDIS_PORT,      // Your Redis port
  },
});

// Process jobs in the queue
jobQueue.process('s',async (job) => {
  console.log('Processing job:', job.id);
  console.log('Job data:', job.data);

  // Simulate a job execution (e.g., time-consuming task)
  try {
    // Execute job here, e.g., send email, process data, etc.
    await executeJob(job.data);
    console.log(`Job ${job.id} executed successfully`);
  } catch (error) {
    console.error(`Job ${job.id} failed`, error);
    throw error;  // If job fails, Bull will retry it (depends on configuration)
  }
});

// Simulated job execution function
const executeJob = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Job executed with data:', data);
      resolve();
    }, 3000);  // Simulate a 3-second task
  });
};

console.log('Server 2 is running and waiting for jobs...');
