let orders = [
  { id: "DH01", name: "Hàng A", status: "pending" },
  { id: "DH02", name: "Hàng B", status: "pending" }
];

let drivers = [
  { name: "Tài xế A" },
  { name: "Tài xế B" }
];

let routes = [];

// ===== ĐIỀU PHỐI =====
function dieuPhoi() {
  routes = [
    {
      id: "T1",
      driver: drivers[0],
      orders: [orders[0]]
    },
    {
      id: "T2",
      driver: drivers[1],
      orders: [orders[1]]
    }
  ];

  orders.forEach(o => o.status = "assigned");

  render();
}

// ===== RENDER =====
function render() {
  // Orders
  let oHTML = "<tr><th>ID</th><th>Tên</th><th>Status</th></tr>";
  orders.forEach(o => {
    oHTML += `<tr><td>${o.id}</td><td>${o.name}</td><td>${o.status}</td></tr>`;
  });
  document.getElementById("ordersTable").innerHTML = oHTML;

  // Assign
  let aHTML = "<tr><th>Tuyến</th><th>Tài xế</th><th>Đơn</th></tr>";
  routes.forEach(r => {
    aHTML += `<tr>
      <td>${r.id}</td>
      <td>${r.driver.name}</td>
      <td>${r.orders.map(o => o.id).join(", ")}</td>
    </tr>`;
  });
  document.getElementById("assignTable").innerHTML = aHTML;
}

// chạy lần đầu
render();
function showPage(page) {
  document.getElementById("orders").style.display = "none";
  document.getElementById("assign").style.display = "none";
  document.getElementById("routes").style.display = "none";
  document.getElementById("tracking").style.display = "none";

  document.getElementById(page).style.display = "block";
}