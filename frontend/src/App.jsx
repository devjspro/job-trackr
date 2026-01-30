import { useEffect, useState } from "react";
import { api } from "./api";
import AddJob from "./components/AddJob";
import JobList from "./components/JobList";
import Filter from "./components/Filter";
export default function App() {
const [jobs, setJobs] = useState([]);
const [status, setStatus] = useState("");
// Fetch jobs
const fetchJobs = async () => {

};
// UseEffect
useEffect(() => {
fetchJobs();
}, [status]);
return (
<div style={{ padding: 20 }}>
<h2>Job Application Tracker</h2>
<AddJob fetchJobs={fetchJobs} />
<Filter setStatus={setStatus} />
<JobList jobs={jobs} fetchJobs={fetchJobs} />
</div>
);
}
