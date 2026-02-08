async function explain() {
  const code = document.getElementById("code").value;
  const language = document.getElementById("language").value;

  const res = await fetch("/explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, language })
  });

  const data = await res.json();

  if (!res.ok) {
    document.getElementById("result").innerText = data.error || "Error occurred";
    return;
  }

  document.getElementById("result").innerText = data.explanation;

  const historyList = document.getElementById("history");
  historyList.innerHTML = "";

  data.history.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item.explanation;
    historyList.appendChild(li);
  });
}
