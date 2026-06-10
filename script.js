function calculate(){
    const dob = document.getElementById("DOB").value;
    if(dob == NaN)
        ageText.innerText = "enter your date of birth"
    
    const ageText = document.getElementById("AgeText");
    let date = new Date()
    let birthday = new Date(dob);

    let age = date.getFullYear() - birthday.getFullYear();
    let daydifference = date.getMonth() - birthday.getMonth();
    let monthDiffernce = date.getDay() - birthday.getDay();

    if(monthDiffernce == 0 && daydifference < 0)
        age--;
    else if(monthDiffernce < 0)
        age--;

    if(age > 0)
        ageText.innerText = `Age = ${age}`;
    else
        ageText.innerText = "Too Young"
}