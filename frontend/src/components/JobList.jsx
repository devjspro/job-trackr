JobList.jsx
import { api } from "../api";
export default function JobList({ jobs, fetchJobs }) {
// Update status
const updateStatus = async (id, status) => {

};
// Delete job
const deleteJob = async (id) => {

};
return (
<ul>
{jobs.map(job => (
<li key={job._id}>
<b>{job.company}</b> – {job.role} ({job.status})
<select onChange={(e) => updateStatus(job._id,
e.target.value)}>
<option>Applied</option>
<option>Interview</option>
<option>Rejected</option>
<option>Offer</option>
</select>
<button onClick={() => deleteJob(job._id)}>❌</button>
</li>
))}
</ul>
);
}