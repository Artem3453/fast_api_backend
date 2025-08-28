document.getElementById('form-btn').addEventListener('click', function(){
    // alert('Thank you for contacting us! We will get back to you soon.');
    let aplle = 4
    const form = document.getElementById("form")

    const fullname = form.elements["name"].value
    const email = form.elements["email"].value
    const message = form.elements["message"].value

    fetch("http://127.0.0.1:8000/contact/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ fullname, email, message })
    })
})