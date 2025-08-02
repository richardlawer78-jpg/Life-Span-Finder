const btnE1 = document.getElementById("btn");
const birthdayE1 = document.getElementById("birthday");

function calculateAge() {
  const birthdayValue = birthdayE1.value;
  console.log(birthdayValue);

  if (birthdayValue === "") {
    alert("Please enter your birthday");
  } else {
    const age = getAge(birthdayValue);
    document.getElementById(
      "result"
    ).innerText = `Your age is ${age} years old`;
  }
}

function getAge(birthdayValue) {
  const today = new Date();
  const birthDate = new Date(birthdayValue);

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

btnE1.addEventListener("click", calculateAge);
