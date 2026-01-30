export default function Filter({ setStatus }) {
return (
<select onChange={(e) => setStatus(e.target.value)}>
<option value="">All</option>
<option value="Applied">Applied</option>
<option value="Interview">Interview</option>
<option value="Rejected">Rejected</option>
<option value="Offer">Offer</option>
</select>
);
}
