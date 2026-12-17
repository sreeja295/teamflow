import {useEffect,useState} from "react";
        const API=import.meta.env.VITE_API_URL || "http://localhost:5000/api/teamflow";
        const initial={"title": "", "project": "", "assignee": "", "priority": "", "status": "", "dueDate": "", "description": ""};
        export default function App(){
          const [rows,setRows]=useState([]),[form,setForm]=useState(initial),[edit,setEdit]=useState(""),[search,setSearch]=useState(""),[status,setStatus]=useState(""),[error,setError]=useState(""),[message,setMessage]=useState("");
          async function call(path="",opts={}){const r=await fetch(API+path,{...opts,headers:{"Content-Type":"application/json",...(opts.headers||{})}});const b=await r.json();if(!r.ok)throw Error(b.message||"Request failed");return b;}
          async function load(){try{setError("");const q=new URLSearchParams();if(search)q.set("search",search);if(status)q.set("status",status);setRows((await call("?"+q)).data);}catch(e){setError(e.message);}}
          useEffect(()=>{load();},[search,status]);
          function change(e){setForm({...form,[e.target.name]:e.target.value});}
          async function submit(e){e.preventDefault();try{const body=Object.fromEntries(Object.entries(form).filter(([,v])=>v!==""));await call(edit?"/"+edit:"",{method:edit?"PATCH":"POST",body:JSON.stringify(body)});setForm(initial);setEdit("");setMessage("Saved successfully");await load();}catch(e){setError(e.message);}}
          function startEdit(row){setEdit(row._id);setForm(Object.fromEntries(Object.keys(initial).map(k=>[k,row[k]?String(row[k]).slice(0,10):""])));}
          async function remove(id){if(!confirm("Delete this record?"))return;try{await call("/"+id,{method:"DELETE"});setMessage("Deleted successfully");load();}catch(e){setError(e.message);}}
          const counts=["Backlog", "Todo", "In Progress", "Review", "Done"];
          return <main><header><div><small>FULL-STACK WORKSPACE</small><h1>TeamFlow</h1><p>Team Project and Task Management</p></div><b>MERN STACK</b></header>
          <section className="stats"><article><small>Visible records</small><strong>{rows.length}</strong></article>{counts.map(s=><article key={s}><small>{s}</small><strong>{rows.filter(r=>r.status===s).length}</strong></article>)}</section>
          <section className="panel"><h2>{edit?"Update record":"Create record"}</h2><form onSubmit={submit} className="form"><label>title<input name="title" value={form.title||""} onChange={change} /></label>
<label>project<input name="project" value={form.project||""} onChange={change} /></label>
<label>assignee<input name="assignee" value={form.assignee||""} onChange={change} /></label>
<label>priority<select name="priority" value={form.priority||""} onChange={change}><option value="">Select</option><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></label>
<label>status<select name="status" value={form.status||""} onChange={change}><option value="">Select</option><option>Backlog</option><option>Todo</option><option>In Progress</option><option>Review</option><option>Done</option></select></label>
<label>dueDate<input type="date" name="dueDate" value={form.dueDate||""} onChange={change} /></label>
<label>description<textarea name="description" value={form.description||""} onChange={change} /></label><div className="actions"><button>{edit?"Save changes":"Create"}</button>{edit&&<button type="button" className="secondary" onClick={()=>{setEdit("");setForm(initial);}}>Cancel</button>}</div></form>{error&&<p className="error">{error}</p>}{message&&<p className="success">{message}</p>}</section>
          <section className="panel"><h2>Manage records</h2><div className="filters"><input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{counts.map(s=><option key={s}>{s}</option>)}</select></div>
          <div className="table"><table><thead><tr><th>title</th><th>project</th><th>assignee</th><th>priority</th><th>status</th><th>Actions</th></tr></thead><tbody>{rows.map(row=><tr key={row._id}><td>{row.title || "—"}</td><td>{row.project || "—"}</td><td>{row.assignee || "—"}</td><td>{row.priority || "—"}</td><td>{row.status || "—"}</td><td><button className="secondary" onClick={()=>startEdit(row)}>Edit</button> <button className="danger" onClick={()=>remove(row._id)}>Delete</button></td></tr>)}{!rows.length&&<tr><td colSpan="6">No records found. Add your first record.</td></tr>}</tbody></table></div></section><footer>React · Express · Node.js · MongoDB</footer></main>;
        }
