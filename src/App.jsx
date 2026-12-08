import { useEffect, useState } from "react";

const pages = [
  { id: "counter", label: "Counter" },
  { id: "crud", label: "CRUD" },
  { id: "about", label: "About" },
];

function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <main className="page">
      <section className="card counter-card">
        <p className="eyebrow">Live counter</p>
        <h1>{count}</h1>
        <div className="button-row">
          <button className="button secondary" onClick={() => setCount((value) => value - 1)}>
            Decrement
          </button>
          <button className="button primary" onClick={() => setCount((value) => value + 1)}>
            Increment
          </button>
        </div>
        <button className="text-button" onClick={() => setCount(0)}>Reset counter</button>
      </section>
    </main>
  );
}

function CrudPage() {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem("student-records");
      return saved ? JSON.parse(saved) : [
        { id: 1, name: "Sabithra", email: "sabithra@example.com" },
      ];
    } catch {
      return [{ id: 1, name: "Sabithra", email: "sabithra@example.com" }];
    }
  });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("student-records", JSON.stringify(records));
  }, [records]);

  function submitRecord(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail) return;

    if (editingId !== null) {
      setRecords((items) =>
        items.map((item) =>
          item.id === editingId
            ? { ...item, name: cleanName, email: cleanEmail }
            : item
        )
      );
      setEditingId(null);
    } else {
      setRecords((items) => [
        ...items,
        { id: Date.now(), name: cleanName, email: cleanEmail },
      ]);
    }

    setName("");
    setEmail("");
  }

  function editRecord(record) {
    setName(record.name);
    setEmail(record.email);
    setEditingId(record.id);
  }

  function cancelEdit() {
    setName("");
    setEmail("");
    setEditingId(null);
  }

  function deleteRecord(id) {
    setRecords((items) => items.filter((item) => item.id !== id));
    if (editingId === id) cancelEdit();
  }

  return (
    <main className="page">
      <section className="card crud-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Data manager</p>
            <h1>Student records</h1>
          </div>
          <span className="count-badge">{records.length} records</span>
        </div>

        <form className="record-form" onSubmit={submitRecord}>
          <label>
            Name
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter name" />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter email" />
          </label>
          <button className="button primary" type="submit">
            {editingId === null ? "Add record" : "Update record"}
          </button>
          {editingId !== null && (
            <button className="text-button" type="button" onClick={cancelEdit}>Cancel</button>
          )}
        </form>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td>{record.name}</td>
                  <td>{record.email}</td>
                  <td>
                    <div className="table-actions">
                      <button className="small-button edit" onClick={() => editRecord(record)}>Edit</button>
                      <button
                        className="small-button delete"
                        onClick={() => deleteRecord(record.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {records.length === 0 && (
                <tr>
                  <td className="empty" colSpan="3">No records yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="page">
      <section className="card about-card">
        <div className="avatar">S</div>
        <p className="eyebrow">About me</p>
        <h1>Sabithra</h1>
        <p className="intro">
          I am learning React and building simple, responsive web applications.
        </p>
        <div className="detail-grid">
          <div><span>Name</span><strong>Sabithra</strong></div>
          <div><span>Role</span><strong>Student / Developer</strong></div>
          <div><span>Location</span><strong>India</strong></div>
          <div><span>Interests</span><strong>Web development</strong></div>
        </div>
      </section>
    </main>
  );
}

function App() {
  const getPage = () => window.location.hash.replace("#/", "") || "counter";
  const [activePage, setActivePage] = useState(getPage);

  useEffect(() => {
    const updatePage = () => setActivePage(getPage());
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  return (
    <div className="app">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#/counter">My App</a>
        <div className="nav-links">
          {pages.map((page) => (
            <a
              key={page.id}
              className={activePage === page.id ? "active" : ""}
              href={`#/${page.id}`}
            >
              {page.label}
            </a>
          ))}
        </div>
      </nav>

      {activePage === "counter" && <CounterPage />}
      {activePage === "crud" && <CrudPage />}
      {activePage === "about" && <AboutPage />}
    </div>
  );
}

export default App;
