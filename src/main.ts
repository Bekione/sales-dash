import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <main class="dashboard-shell">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>Sales Dash</span>
      </div>
      <nav aria-label="Primary">
        <a class="nav-item is-active" href="#" aria-current="page">Overview</a>
        <a class="nav-item" href="#">Deals</a>
        <a class="nav-item" href="#">Customers</a>
        <a class="nav-item" href="#">Reports</a>
      </nav>
    </aside>

    <section class="content">
      <header class="topbar">
        <h1>Sales Tracking Dashboard</h1>
        <button type="button" class="button">+ New Entry</button>
      </header>

      <section class="kpi-grid" aria-label="Sales metrics">
        <article class="card">
          <p class="label">Total Revenue</p>
          <p class="value">$0.00</p>
        </article>
        <article class="card">
          <p class="label">Open Deals</p>
          <p class="value">0</p>
        </article>
        <article class="card">
          <p class="label">Win Rate</p>
          <p class="value">0%</p>
        </article>
      </section>

      <section class="panel">
        <h2>Base Boilerplate Ready</h2>
        <p>
          Starter page and assets were removed. We will connect Supabase and replace these
          placeholders with our real sales data components.
        </p>
      </section>
    </section>
  </main>
`;
