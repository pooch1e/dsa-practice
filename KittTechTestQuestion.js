//test data

const Agents = [
  { id: 'troy', skills: ['plumbing', 'carpentry'] },
  { id: 'frank', skills: ['plumbing', 'electrical'] },
  { id: 'joel', skills: ['scooting', 'cars'] },
];

const Jobs = [
  { id: 'job-1', agentId: 'troy', startHour: 8 },
  { id: 'job-2', agentId: 'troy', startHour: 10 },
  ,
  { id: 'job-3', agentId: 'frank', startHour: 12 },
];

// Agents only work 8am - 5pm
// Earliest start hour is 8 and finish hour 16
// All jobs last one hour

/* We are given the schedule for the coming day (jobs), and a list of agents and their skills. At 6am, we get a complaint from one of our clients about a problem in their office. Solving this problem will require an agent with a certain skill. We want to find earliest possible start hour for us to create a new job. 

Create a function that, given jobs, agents and a required skill, finds the earliest start hour that job could start with that skill level. */
