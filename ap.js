const nameField = document.querySelector("#nameField");
const emailField = document.querySelector("#emailField");
const numberField = document.querySelector("#numberField");
const submitButton = document.querySelector("#submitButton");
const resultDiv = document.querySelector("#result");
const jobField = document.querySelector("#job");

let data = JSON.parse(localStorage.getItem("users")) || [];

renderData();

submitButton.addEventListener("click", function () {
  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const number = numberField.value.trim();
  const job = jobField.value.trim();

  if (!name || !email || !number || !job) {
    alert("Please fill all fields!");
    return;
  }
  const newUser = { name, email, number, job };
  data.push(newUser);

  localStorage.setItem("users", JSON.stringify(data));

  nameField.value = "";
  emailField.value = "";
  numberField.value = "";
  jobField.value = "";

  renderData();
});
function renderData() {
  resultDiv.innerHTML = "";
  data.forEach((user, index) => {
    const postDiv = document.createElement("div");
    postDiv.style.margin = "10px 0";
    postDiv.style.border = "1px solid #ccc";
    postDiv.style.padding = "10px";

    const text = document.createElement("span");
    text.textContent = `Name: ${user.name}, Email: ${user.email}, Number: ${user.number} job : ${user.job}`;
    text.style.marginRight = "10px";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    editBtn.addEventListener("click", function () {
      const newName = prompt("Edit name:", user.name);
      const newEmail = prompt("Edit email:", user.email);
      const newNumber = prompt("Edit number:", user.number);
      const nejob = prompt("Edit job:", user.job);

      if (newName && newEmail && newNumber && nejob) {
        data[index] = {
          name: newName,
          email: newEmail,
          number: newNumber,
          job: nejob,
        };
        localStorage.setItem("users", JSON.stringify(data));
        renderData();
      }
    });

    deleteBtn.addEventListener("click", function () {
      data.splice(index, 1);
      localStorage.setItem("users", JSON.stringify(data));
      renderData();
    });

    postDiv.appendChild(text);
    postDiv.appendChild(editBtn);
    postDiv.appendChild(deleteBtn);

    resultDiv.appendChild(postDiv);
  });
}
