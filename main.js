const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = -1;

const addExpense = (event) => {
  event.preventDefault()
  
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  console.log(title, amount, category, date);

  const newExpense = {
    id: Date.now().toString(),
    title,
    amount: Number(amount),
    category,
    date
  }

  if(editId === -1){
    expenses.push(newExpense);
  }else{
    expenses[editId] = newExpense;
    editId = -1;
  }

  localStorage.setItem('expenses', JSON.stringify(expenses));
  
  renderExpenses();

  document.getElementById("change-btn").innerText = "Add Expense";

  // title = "";
  // amount = "";
  // category = "";
  // date = "";
  event.target.reset();
}

const renderExpenses = () => {
  const expenseList = document.getElementById("expenseList");

  expenseList.innerHTML = "";

  expenses.forEach((item, idx) => {
    console.log(item);

    let rowData = `
      <tr>
        <td>${item.title}</td>
        <td>${item.amount}</td>
        <td>${item.category}</td>
        <td>${item.date}</td>
        <td>
          <button onclick="updateExpense(${idx})">Edit</button>
          <button onclick="deleteExpense(${item.id})">Delete</button>
        </td>
      </tr>
    `;
    expenseList.innerHTML += rowData;
  })

  updateTotalValue()
}

const updateExpense = (idx) => {
  console.log(idx);
  let e = expenses[idx]
  console.log(e);

  document.getElementById("title").value = e.title;
  document.getElementById("amount").value = e.amount;
  document.getElementById("category").value = e.category;
  document.getElementById("date").value = e.date;

  editId = idx;

  document.getElementById("change-btn").innerText = "Update Expense";
}

const deleteExpense = (itemID) => {
  const foundID = expenses.findIndex((item) => item.id == itemID)
  console.log(foundID);
  
  if(foundID !== -1)
    expenses.splice(foundID, 1);

  localStorage.setItem('expenses', JSON.stringify(expenses));

  renderExpenses();
}

const updateTotalValue = () => {
  let total = expenses.reduce((sum, curr) => sum + curr.amount, 0)

  document.getElementById('total').innerText = total;
}

renderExpenses();