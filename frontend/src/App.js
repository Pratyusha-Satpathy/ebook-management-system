import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [role, setRole] = useState(null);
  const [active, setActive] = useState("books");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [books, setBooks] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [issuedReport, setIssuedReport] = useState([]);
  const [overdueReport, setOverdueReport] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [stockSummary, setStockSummary] = useState([]);

  const [suppliers, setSuppliers] = useState([]);
  const [supplierName, setSupplierName] = useState("");
  const [supplierContact, setSupplierContact] = useState("");
const [supplierAddress, setSupplierAddress] = useState("");

  const [purchaseBook, setPurchaseBook] = useState("");
  const [purchaseQty, setPurchaseQty] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const [members, setMembers] = useState([]);
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [quantity, setQuantity] = useState("");

  const [search, setSearch] = useState("");

  // LOGIN
  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      setRole(res.data.role);
      localStorage.setItem("token", res.data.token);
    } catch {
      alert("Invalid credentials");
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchTransactions();
    fetchSuppliers();
    fetchPurchaseHistory();
    fetchMembers();
  }, []);

  // FETCH
  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  const searchBooks = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/books/search?title=${search}`
    );
    setBooks(res.data);
  };
 const searchTransactions = async () => {
  const res = await axios.get(
    `http://localhost:5000/api/transactions/search?title=${search}`
  );
  setTransactions(res.data);
};

  const fetchTransactions = async () => {
    const res = await axios.get("http://localhost:5000/api/transactions");
    setTransactions(res.data);
  };

  const fetchIssuedReport = async () => {
    const res = await axios.get("http://localhost:5000/api/transactions/report/issued");
    setIssuedReport(res.data);
  };

  const fetchOverdueReport = async () => {
    const res = await axios.get("http://localhost:5000/api/transactions/report/overdue");
    setOverdueReport(res.data);
  };

  const fetchPurchaseHistory = async () => {
    const res = await axios.get("http://localhost:5000/api/purchase/report/history");
    setPurchaseHistory(res.data);
  };

  const fetchStockSummary = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setStockSummary(res.data);
  };

  const fetchSuppliers = async () => {
    const res = await axios.get("http://localhost:5000/api/suppliers");
    setSuppliers(res.data);
  };

  const fetchMembers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setMembers(res.data);
  };

  // ACTIONS
  const addBook = async () => {
    await axios.post("http://localhost:5000/api/books", {
      title, author, isbn, quantity,
    });
    fetchBooks();
  };
  const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/books/${id}`);
    alert("Book deleted");
    fetchBooks(); // refresh list
  } catch (err) {
    console.error(err);
  }
};

  const issueBook = async (bookId) => {
    await axios.post("http://localhost:5000/api/transactions/issue", { bookId });
    alert("Book issued successfully 📚");
    fetchBooks();
    fetchTransactions();
  };

  const returnBook = async (id) => {
    await axios.post("http://localhost:5000/api/transactions/return", {
      transactionId: id,
    });
    alert("Book returned successfully ✅");

    fetchBooks();
    fetchTransactions();
  };

  const renewBook = async (id) => {
    await axios.post("http://localhost:5000/api/transactions/renew", {
      transactionId: id,
    });
    alert("Book renewed successfully 🔄");
    fetchTransactions();
  };

  const addSupplier = async () => {
  await axios.post("http://localhost:5000/api/suppliers", {
    name: supplierName,
    contact: supplierContact,
    address: supplierAddress,
  });

  // clear inputs (important for UI)
  setSupplierName("");
  setSupplierContact("");
  setSupplierAddress("");

  fetchSuppliers();
};

  const addPurchase = async () => {
    await axios.post("http://localhost:5000/api/purchase", {
      bookTitle: purchaseBook,
      quantity: purchaseQty,
      invoiceNumber,
    });
    fetchBooks();
    fetchPurchaseHistory();
  };
  

  const addMember = async () => {
    await axios.post("http://localhost:5000/api/users", {
      name: memberName,
      email: memberEmail,
    });
    fetchMembers();
  };

  const deleteMember = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchMembers();
  };

  // LOGIN UI
  if (!role) {
    return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <input
          className="login-input"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
  }

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>📚 Library</h2>
        <button className={active === "books" ? "active" : ""}
  onClick={() => setActive("books")}
>
  Books</button>
        <button className={active === "transactions" ? "active" : ""}
  onClick={() => setActive("transactions")}
>
  {role === "librarian" ? "Transactions" : "View History"}
        </button>

        {role === "librarian" && (
          <>
            <button
  className={active === "reports" ? "active" : ""}
  onClick={() => setActive("reports")}
>
  Reports
</button>
<button
  className={active === "purchase" ? "active" : ""}
  onClick={() => setActive("purchase")}
>
  Purchase
</button>
<button
  className={active === "members" ? "active" : ""}
  onClick={() => setActive("members")}
>
  Members
</button>
          </>
        )}

        <button className="logout-btn" onClick={() => setRole(null)}>Logout</button>
      </div>

      {/* MAIN */}
      <div className="main">
        <div className="dashboard-header">
  <h2>
    {role === "librarian"
      ? "Welcome to Librarian Dashboard 📚"
      : "Welcome to User Dashboard 👤"}
  </h2>

  <h1>{active.toUpperCase()}</h1>
</div>
        {/* BOOKS */}
        {active === "books" && (
          <>
            <div className="form">
              <input placeholder="Search Books " onChange={(e) => setSearch(e.target.value)} />
              <button className="btn primary" onClick={searchBooks}>Search</button>
              <button className="btn" onClick={fetchBooks}>Reset</button>
            </div>

            {role === "librarian" && (
              <div className="form">
                <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
                <input placeholder="Author" onChange={(e) => setAuthor(e.target.value)} />
                <input placeholder="ISBN" onChange={(e) => setIsbn(e.target.value)} />
                <input placeholder="Qty" onChange={(e) => setQuantity(e.target.value)} />
                <button className="btn primary" onClick={addBook}>Add Book</button>
                
              </div>
            )}

            {books.map((b) => (
              <div className="card book-card" key={b._id}>
  
  <div className="book-details">
    <h3>{b.title}</h3>
    <p>{b.author}</p>

    <p className={b.quantity > 0 ? "available" : "out"}>
      {b.quantity > 0 ? "Available" : "Out of Stock"}
    </p>

    {role === "librarian" && (
      <div className="book-actions">
        <button className="btn primary" onClick={() => issueBook(b._id)}>
          Issue
        </button>
      </div>
    )}
  </div>

  {role === "librarian" && (
    <button
      className="btn delete-btn"
      onClick={() => handleDelete(b._id)}
    >
      Delete
    </button>
  )}

</div>
            ))}
          </>
        )}

       {active === "transactions" && (
  <div>

    {/* SEARCH BAR */}
    <div className="form">
      <input
        placeholder="Search Books"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="btn primary" onClick={searchTransactions}>
        Search
      </button>

      <button
        className="btn"
        onClick={() => {
          setSearch("");
          fetchTransactions();
        }}
      >
        Reset
      </button>
    </div>

    {/* TRANSACTIONS LIST */}
    {transactions.map((t) => {
      const today = new Date();
      const due = new Date(t.dueDate);

      const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
      const isOverdue = today > due && t.status === "issued";
      const isNearDue = diffDays <= 2 && diffDays >= 0 && t.status === "issued";

      let fine = 0;
      if (isOverdue) {
        fine = Math.ceil((today - due) / (1000 * 60 * 60 * 24)) * 5;
      }

      return (
        <div className="card transaction-card" key={t._id}>
          <h3>{t.book?.title}</h3>

          <p className="due-date">
            📅 Due: {due.toLocaleDateString()}
          </p>

          <span
            className={
              t.status === "returned"
                ? "badge green"
                : isOverdue
                ? "badge red"
                : isNearDue && role !== "librarian"
                ? "badge orange"
                : "badge yellow"
            }
          >
            {t.status === "returned"
              ? "Returned"
              : isOverdue
              ? "Overdue"
              : isNearDue && role !== "librarian"
              ? "Due Soon"
              : "Issued"}
          </span>

          {isOverdue && <p className="fine">Fine: ₹{fine}</p>}

          {t.status === "issued" && (
            <div className="transaction-actions">
              {role === "librarian" && (
                <button
                  className="btn warning"
                  onClick={() => returnBook(t._id)}
                >
                  Return
                </button>
              )}

              {(role === "student" || role === "teacher") && (
                <button
                  className="btn primary"
                  onClick={() => renewBook(t._id)}
                >
                  Renew
                </button>
              )}
            </div>
          )}
        </div>
      );
    })}
  </div>
)}

        {/* REPORTS */}
        {active === "reports" && role === "librarian" && (
  <>
    {/* BUTTONS */}
    <div className="report-buttons">
      <button className="btn issued" onClick={fetchIssuedReport}>Issued</button>
      <button className="btn overdue" onClick={fetchOverdueReport}>Overdue</button>
      <button className="btn stock" onClick={fetchStockSummary}>Stock</button>
      <button className="btn purchase" onClick={fetchPurchaseHistory}>Purchase</button>
    </div>

    {/* ISSUED */}
    <div className="report-card">
      <h3>Issued Books</h3>
      <div className="table">
        <div className="table-header">
          <span>Book</span>
          <span>Status</span>
        </div>

        {issuedReport.map((r) => (
          <div className="table-row" key={r._id}>
            <span>{r.book?.title}</span>
            <span className="status issued-text">{r.status}</span>
          </div>
        ))}
      </div>
    </div>

    {/* OVERDUE */}
    <div className="report-card">
      <h3>Overdue Books</h3>
      <div className="table">
        <div className="table-header">
          <span>Book</span>
          <span>Status</span>
        </div>

        {overdueReport.map((r) => (
          <div className="table-row" key={r._id}>
            <span>{r.book?.title}</span>
            <span className="status overdue-text">Overdue</span>
          </div>
        ))}
      </div>
    </div>

    {/* STOCK */}
    <div className="report-card">
      <h3>Stock Summary</h3>
      <div className="table">
        <div className="table-header">
          <span>Book</span>
          <span>Quantity</span>
        </div>

        {stockSummary.map((b) => (
          <div className="table-row" key={b._id}>
            <span>{b.title}</span>
            <span className={b.quantity > 0 ? "available" : "out"}>
              {b.quantity}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* PURCHASE */}
    <div className="report-card">
      <h3>Purchase History</h3>
      <div className="table">
        <div className="table-header">
          <span>Book</span>
          <span>Qty</span>
          <span>Invoice</span>
        </div>

        {purchaseHistory.map((p) => (
          <div className="table-row" key={p._id}>
            <span>{p.bookTitle}</span>
            <span>{p.quantity}</span>
            <span>{p.invoiceNumber}</span>
          </div>
        ))}
      </div>
    </div>
  </>
)}
{/* PURCHASE */}
{active === "purchase" && role === "librarian" && (
  <>
    {/* ADD SUPPLIER */}
    <div className="card">
  <h3>Add Supplier</h3>

  <div className="form-row">
    <input
      placeholder="Supplier Name"
      value={supplierName}
      onChange={(e) => setSupplierName(e.target.value)}
    />

    <input
      placeholder="Contact Number"
      value={supplierContact}
      onChange={(e) => setSupplierContact(e.target.value)}
    />

    <input
      placeholder="Address"
      value={supplierAddress}
      onChange={(e) => setSupplierAddress(e.target.value)}
    />

    <button className="btn add" onClick={addSupplier}>
      Add Supplier
    </button>
  </div>
</div>

    {/* ADD PURCHASE */}
    <div className="card">
      <h3>Add Purchase</h3>
      <div className="form-row">
        <input
          placeholder="Book Title"
          value={purchaseBook}
          onChange={(e) => setPurchaseBook(e.target.value)}
        />
        <input
          placeholder="Quantity"
          value={purchaseQty}
          onChange={(e) => setPurchaseQty(e.target.value)}
        />
        <input
          placeholder="Invoice Number"
          value={invoiceNumber}
          onChange={(e) => setInvoiceNumber(e.target.value)}
        />
        <button className="btn add" onClick={addPurchase}>
          Add Purchase
        </button>
      </div>
    </div>

    {/* SUPPLIERS LIST */}
   <div className="report-card">
  <h3>Suppliers</h3>

  <div className="table">
    <div className="table-header">
      <span>Name</span>
      <span>Contact</span>
      <span>Address</span>
    </div>

    {suppliers.map((s) => (
      <div className="table-row" key={s._id}>
        <span>{s.name}</span>
        <span>{s.contact}</span>
        <span>{s.address}</span>
      </div>
    ))}
  </div>
</div>

    {/* PURCHASE HISTORY */}
    <div className="report-card">
      <h3>Purchase History</h3>

      <div className="table">
        <div className="table-header">
          <span>Book</span>
          <span>Qty</span>
          <span>Invoice</span>
        </div>

        {purchaseHistory.map((p) => (
          <div className="table-row" key={p._id}>
            <span>{p.bookTitle}</span>
            <span>{p.quantity}</span>
            <span>{p.invoiceNumber}</span>
          </div>
        ))}
      </div>
    </div>
  </>
)}

        {/* MEMBERS */}
        {/* MEMBERS */}
{active === "members" && role === "librarian" && (
  <>
    {/* ADD MEMBER FORM */}
    <div className="form">
      <input
        placeholder="Name"
        value={memberName}
        onChange={(e) => setMemberName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={memberEmail}
        onChange={(e) => setMemberEmail(e.target.value)}
      />

      <button className="btn add" onClick={addMember}>
        Add Member
      </button>
    </div>

    {/* ✅ MEMBER LIST (REPLACE YOUR MAP WITH THIS) */}
    <div className="report-card">
      <h3>Member List</h3>

      <div className="table">
        <div className="table-header">
          <span>Name</span>
          <span>Email</span>
          <span>Action</span>
        </div>

        {members.map((m) => (
          <div className="table-row" key={m._id}>
            <span>{m.name}</span>
            <span>{m.email}</span>

            <button
              className="btn delete"
              onClick={() => deleteMember(m._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  </>
)}
      </div>
    </div>
  );
}

export default App;