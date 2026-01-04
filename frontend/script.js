fetch("http://127.0.0.1:5000/data")
.then(response => response.json())
.then(data => {
  const inventoryDiv = document.getElementById("inventory");
  data.inventory.forEach(item => {
    const p = document.createElement("p");
    p.innerText = `${item.item} (${item.location}) : ${item.stock}`;
    p.className = item.stock < 30 ? "low" : "high";
    inventoryDiv.appendChild(p);
  });

  const alertList = document.getElementById("alerts");
  data.alerts.forEach(alert => {
    const li = document.createElement("li");
    li.innerText = alert;
    alertList.appendChild(li);
  });
});
