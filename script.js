let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expense-form");
const errorEl = document.getElementById("error");
const totalEl = document.getElementById("total");
const resetBtn = document.getElementById("reset-btn");

// Map category to card ul
const cardMap = {
  Food: document.querySelector("#Food-card ul"),
  Travel: document.querySelector("#Travel-card ul"),
  Study: document.querySelector("#Study-card ul"),
  Misc: document.querySelector("#Misc-card ul")
};

form.addEventListener("submit", e => {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const note = document.getElementById("note").value;

  if(!amount || !category){
    errorEl.textContent = "Please enter amount and category";
    return;
  }
  errorEl.textContent = "";

  const expense = { amount: Number(amount), category, note };
  expenses.push(expense);
  saveExpenses();
  displayExpenses();
  form.reset();
});

resetBtn.addEventListener("click", () => {
  form.reset();
  errorEl.textContent = "";
});

// Save to localStorage
function saveExpenses(){
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display
function displayExpenses(){
  // Clear all cards first
  Object.values(cardMap).forEach(ul => ul.innerHTML = "");

  let total = 0;
  expenses.forEach((exp, index) => {
    total += exp.amount;

    const li = document.createElement("li");
    li.textContent = `₹${exp.amount}${exp.note ? " - "+exp.note : ""}`;

    // delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.addEventListener("click", () => {
      expenses.splice(index,1);
      saveExpenses();
      displayExpenses();
    });
    li.appendChild(delBtn);

    // append to correct card
    if(cardMap[exp.category]){
      cardMap[exp.category].appendChild(li);
    } else {
      cardMap["Misc"].appendChild(li);
    }
  });

  totalEl.textContent = total;
}

displayExpenses();
