function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value / 100;

    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    document.getElementById("result").innerText = "Your BMI is " + bmi;
}

function validateForm() {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");

    if(name.value === "" || email.value === "" || phone.value === "") {
        document.getElementById("message").innerText = "Please fill all fields.";
        return;
    }

    document.getElementById("message").innerText = "Form submitted successfully!";

    name.value = "";
    email.value = "";
    phone.value = "";
}