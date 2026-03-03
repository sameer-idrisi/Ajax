$("#loginForm").submit(function(event){

    console.log("Form Submitted");

    event.preventDefault(); 

    let email = $("#email").val();
    let password = $("#password").val();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passPattern = /^.{5,}$/;

    if(!emailPattern.test(email)){
        $("#message").text("Invalid Email Format");
        return;
    }

    if(!passPattern.test(password)){
        $("#message").text("Password must be at least 5 characters");
        return;
    }

    $.ajax({
        url: "users.json",
        method: "GET",
        success: function(data){

            console.log("Data received:", data);

            let validUser = false;

            data.forEach(function(user){
                if(user.email === email && user.password === password){
                    validUser = true;
                }
            });

            if(validUser){
                $("#message").text("Login Successful");
            } else {
                $("#message").text("Invalid Credentials");
            }
        },
        error: function(){
            console.log("AJAX Error Occurred");
            $("#message").text("Error loading data");
        }
    });

});