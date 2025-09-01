// server1.js

const express = require('express');
const Bull = require('bull');
const Redis = require('ioredis');
const dotenv = require('dotenv');
dotenv.config()
// Initialize Express
const app = express();
app.use(express.json());

// Create a new Bull queue (jobsQueue)
const jobQueue = new Bull('jobs', {
  redis: {
    host:process.env.REDIS_HOST, // Your Redis host
    port: process.env.REDIS_PORT,        // Your Redis port
  },
});

// Endpoint to push a job to the queue
app.post('/push-job', async (req, res) => {
  const { jobData } = req.body;

  try {
    // Add job to the queue
    const job = await jobQueue.add(jobData);
    res.status(200).json({ message: 'Job added successfully', jobId: job.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add job', error: error.message });
  }
});

// Start the Express server
app.listen(process.env.SERVER_ONE_PORT, () => {
  console.log(`Server 1 is running on http://localhost:${process.env.SERVER_ONE_PORT}`);
});
