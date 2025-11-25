document.querySelector("button[type='submit']").addEventListener("click", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("❌ Please fill Name, Email, and Message!");
        return;
    }

    alert("🎉 Form submitted successfully!");
});
