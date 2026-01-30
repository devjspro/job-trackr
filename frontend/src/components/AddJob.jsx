
import { useState } from "react";
import { api } from "../api";

export default function AddJob({ fetchJobs }) {
const [company, setCompany] = useState("");
const [role, setRole] = useState("");
// Add job
const submit = async (e) => {

};

return (
<form onSubmit={submit}>
<input placeholder="Company" value={company}
onChange={(e) => setCompany(e.target.value)} />
<input placeholder="Role" value={role}
onChange={(e) => setRole(e.target.value)} />
<button>Add</button>
</form>
);
}
