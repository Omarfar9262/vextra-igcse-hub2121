// ==========================================
// VEXTRA ADMIN ACCOUNTS
// ==========================================

const VEXTRA_ADMINS = [
    {
        username: "omar-admin",
        password: "VextraAdmin2026",
        name: "Omar Farouk",
        role: "admin",
        permissions: "all",
        status: "active"
    },

    {
        username: "admin2",
        password: "AdminTest2026",
        name: "Admin 2",
        role: "admin",
        permissions: "all",
        status: "active"
    }
];

// ==========================================
// VEXTRA TEAM ACCOUNTS
// ==========================================

const TEAM_ACCOUNTS = [
    {
        username: "VEXTRA_TEAM22",
        password: "TeamVextraMahmoud",
        name: "Mahmoud",
        role: "team",
        status: "active"
    },

    {
        username: "VEXTRA_TEAM23",
        password: "TeamVextraAhmed",
        name: "Ahmed",
        role: "team",
        status: "active"
    },

    {
        username: "VEXTRA_TEAM24",
        password: "TeamVextraOmar",
        name: "Omar",
        role: "team",
        status: "active"
    }
];


// ==========================================
// TEAM LOGIN FUNCTION
// ==========================================

function teamLogin(username, password) {

    const account = TEAM_ACCOUNTS.find(function (user) {

        return (
            user.username === username &&
            user.password === password &&
            user.status === "active"
        );

    });


    if (!account) {

        return {
            success: false,
            message: "Incorrect username or password."
        };

    }


    // Save the logged-in account
    localStorage.setItem(
        "VEXTRA_TEAM_SESSION",
        JSON.stringify({
            username: account.username,
            name: account.name,
            role: account.role,
            loginTime: new Date().toISOString()
        })
    );


    return {
        success: true,
        user: account
    };

}

// ==========================================
// ADMIN LOGIN
// ==========================================

function loginAdmin(username, password) {

    const admin = VEXTRA_ADMINS.find(
        account =>
            account.username === username &&
            account.password === password &&
            account.status === "active"
    );

    if (!admin) {
        return {
            success: false,
            message: "Invalid admin username or password."
        };
    }

    localStorage.setItem(
        "VEXTRA_ADMIN_SESSION",
        JSON.stringify({
            username: admin.username,
            name: admin.name,
            role: admin.role,
            loginTime: new Date().toISOString()
        })
    );

    return {
        success: true,
        user: admin
    };
}


// ==========================================
// TEAM LOGIN
// ==========================================

function loginTeam(username, password) {

    const member = VEXTRA_TEAM.find(
        account =>
            account.username === username &&
            account.password === password &&
            account.status === "active"
    );

    if (!member) {
        return {
            success: false,
            message: "Invalid team username or password."
        };
    }

    localStorage.setItem(
        "VEXTRA_TEAM_SESSION",
        JSON.stringify({
            username: member.username,
            name: member.name,
            role: member.role,
            permissions: member.permissions,
            loginTime: new Date().toISOString()
        })
    );

    return {
        success: true,
        user: member
    };
}

// ==========================================
// LOGOUT
// ==========================================

function logoutAdmin() {
    localStorage.removeItem("VEXTRA_ADMIN_SESSION");
    window.location.href = "admin-login.html";
}

function logoutTeam() {
    localStorage.removeItem("VEXTRA_TEAM_SESSION");
    window.location.href = "team-login.html";
}

// ==========================================
// PROTECT ADMIN DASHBOARD
// ==========================================

function requireAdmin() {

    const session = localStorage.getItem("VEXTRA_ADMIN_SESSION");

    if (!session) {
        window.location.href = "admin-login.html";
        return null;
    }

    return JSON.parse(session);
}


// ==========================================
// PROTECT TEAM DASHBOARD
// ==========================================

function requireTeam() {

    const session = localStorage.getItem("VEXTRA_TEAM_SESSION");

    if (!session) {
        window.location.href = "team-login.html";
        return null;
    }

    return JSON.parse(session);
}

window.VEXTRA_AUTH = {
    loginAdmin,
    loginTeam,
    logoutAdmin,
    logoutTeam,
    requireAdmin,
    requireTeam
};











































/* =========================================================
   VEXTRA IGCSE HUB
   USER AUTHENTICATION SYSTEM
   Browser Prototype
========================================================= */

(() => {

"use strict";


/* =========================================================
   STORAGE KEYS
========================================================= */

const USERS_KEY = "VEXTRA_USERS";

const SESSION_KEY = "VEXTRA_CURRENT_USER";

const VERSION_KEY = "VEXTRA_AUTH_VERSION";



/* =========================================================
   INITIALIZE STORAGE
========================================================= */

function getUsers(){

    try{

        const users =
            JSON.parse(
                localStorage.getItem(USERS_KEY)
            );

        return Array.isArray(users)
            ? users
            : [];

    }catch(error){

        return [];

    }

}



function saveUsers(users){

    localStorage.setItem(
        USERS_KEY,
        JSON.stringify(users)
    );

}



function getCurrentUser(){

    try{

        return JSON.parse(
            localStorage.getItem(SESSION_KEY)
        );

    }catch(error){

        return null;

    }

}



function saveCurrentUser(user){

    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify(user)
    );

}



function logout(){

    localStorage.removeItem(
        SESSION_KEY
    );

    window.location.href =
        "login-user.html";

}



/* =========================================================
   UTILITIES
========================================================= */

function normalizeEmail(email){

    return email
        .trim()
        .toLowerCase();

}



function normalizeUsername(username){

    return username
        .trim()
        .toLowerCase();

}



function generateID(){

    return (
        "VX-" +
        Date.now().toString(36) +
        "-" +
        Math.random()
            .toString(36)
            .substring(2,8)
    ).toUpperCase();

}



function showMessage(element,message,type){

    if(!element) return;

    element.textContent = message;

    element.className =
        "auth-message " + type;

}



function calculatePasswordStrength(password){

    let score = 0;

    if(password.length >= 8)
        score++;

    if(/[A-Z]/.test(password))
        score++;

    if(/[a-z]/.test(password))
        score++;

    if(/[0-9]/.test(password))
        score++;

    if(/[^A-Za-z0-9]/.test(password))
        score++;


    return score;

}



/* =========================================================
   PASSWORD STRENGTH
========================================================= */

function setupPasswordStrength(){

    const password =
        document.getElementById(
            "password"
        );

    const bar =
        document.getElementById(
            "passwordStrengthBar"
        );

    const text =
        document.getElementById(
            "passwordStrengthText"
        );


    if(!password || !bar || !text)
        return;


    password.addEventListener(
        "input",
        () => {

            const score =
                calculatePasswordStrength(
                    password.value
                );


            const percentage =
                (score / 5) * 100;


            bar.style.width =
                percentage + "%";


            const messages = [

                "Password strength: —",

                "Very weak",

                "Weak",

                "Medium",

                "Strong",

                "Very strong"

            ];


            text.textContent =
                "Password strength: " +
                messages[score];

        }
    );

}



/* =========================================================
   SHOW / HIDE PASSWORD
========================================================= */

function setupPasswordToggles(){

    document
        .querySelectorAll(
            ".toggle-password"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const targetID =
                        button.dataset.target;


                    const input =
                        document.getElementById(
                            targetID
                        );


                    if(!input)
                        return;


                    if(input.type === "password"){

                        input.type =
                            "text";

                        button.textContent =
                            "🙈";

                    }else{

                        input.type =
                            "password";

                        button.textContent =
                            "👁";

                    }

                }
            );

        });

}



/* =========================================================
   REGISTER
========================================================= */

function setupRegistration(){

    const form =
        document.getElementById(
            "registerForm"
        );


    if(!form)
        return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const message =
                document.getElementById(
                    "registerMessage"
                );


            const fullName =
                document
                    .getElementById(
                        "fullName"
                    )
                    .value
                    .trim();


            const username =
                document
                    .getElementById(
                        "username"
                    )
                    .value
                    .trim();


            const email =
                normalizeEmail(
                    document
                        .getElementById(
                            "email"
                        )
                        .value
                );


            const password =
                document
                    .getElementById(
                        "password"
                    )
                    .value;


            const confirmPassword =
                document
                    .getElementById(
                        "confirmPassword"
                    )
                    .value;


            const terms =
                document
                    .getElementById(
                        "terms"
                    )
                    .checked;



            /* VALIDATION */

            if(fullName.length < 2){

                showMessage(
                    message,
                    "Please enter your full name.",
                    "error"
                );

                return;

            }



            if(username.length < 3){

                showMessage(
                    message,
                    "Username must contain at least 3 characters.",
                    "error"
                );

                return;

            }



            if(!/^[a-zA-Z0-9_.-]+$/.test(username)){

                showMessage(
                    message,
                    "Username can only contain letters, numbers, dots, underscores and hyphens.",
                    "error"
                );

                return;

            }



            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){

                showMessage(
                    message,
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }



            if(password.length < 8){

                showMessage(
                    message,
                    "Password must contain at least 8 characters.",
                    "error"
                );

                return;

            }



            if(password !== confirmPassword){

                showMessage(
                    message,
                    "Passwords do not match.",
                    "error"
                );

                return;

            }



            if(!terms){

                showMessage(
                    message,
                    "Please accept the account terms.",
                    "error"
                );

                return;

            }



            /* GET USERS */

            const users =
                getUsers();


            const usernameExists =
                users.some(
                    user =>
                        normalizeUsername(
                            user.username
                        ) ===
                        normalizeUsername(
                            username
                        )
                );


            if(usernameExists){

                showMessage(
                    message,
                    "That username is already registered.",
                    "error"
                );

                return;

            }



            const emailExists =
                users.some(
                    user =>
                        normalizeEmail(
                            user.email
                        ) === email
                );


            if(emailExists){

                showMessage(
                    message,
                    "That email is already registered.",
                    "error"
                );

                return;

            }



            /* CREATE USER */

            const newUser = {

                id: generateID(),

                fullName:

                    fullName,

                username:

                    username,

                email:

                    email,

                password:

                    password,


                createdAt:

                    new Date()
                        .toISOString(),


                lastLogin:

                    null,


                accountStatus:

                    "active",


                role:

                    "student",


                progress: {

                    xp: 0,

                    level: 1,

                    rank: "BEGINNER",

                    streak: 0,

                    achievements: [],

                    papersCompleted: 0,

                    quizzesCompleted: 0,

                    averageScore: 0

                }

            };



            users.push(
                newUser
            );


            saveUsers(
                users
            );



            /* AUTOMATIC LOGIN */

            saveCurrentUser(
                newUser
            );



            showMessage(
                message,
                "Account created successfully! Redirecting...",
                "success"
            );


            setTimeout(
                () => {

                    window.location.href =
                        "rank.html";

                },
                900
            );

        }
    );

}



/* =========================================================
   LOGIN
========================================================= */

function setupLogin(){

    const form =
        document.getElementById(
            "loginForm"
        );


    if(!form)
        return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const message =
                document.getElementById(
                    "loginMessage"
                );


            const identifier =
                document
                    .getElementById(
                        "loginEmail"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById(
                        "loginPassword"
                    )
                    .value;


            const remember =
                document
                    .getElementById(
                        "rememberMe"
                    )
                    .checked;


            const users =
                getUsers();


            const user =
                users.find(
                    account =>

                        (
                            normalizeEmail(
                                account.email
                            ) === identifier

                            ||

                            normalizeUsername(
                                account.username
                            ) === identifier

                        )

                        &&

                        account.password ===
                        password

                );


            if(!user){

                showMessage(
                    message,
                    "Incorrect username/email or password.",
                    "error"
                );

                return;

            }



            if(
                user.accountStatus !==
                "active"
            ){

                showMessage(
                    message,
                    "This account is currently unavailable.",
                    "error"
                );

                return;

            }



            /* UPDATE LOGIN TIME */

            user.lastLogin =
                new Date()
                    .toISOString();


            const index =
                users.findIndex(
                    account =>
                        account.id ===
                        user.id
                );


            users[index] =
                user;


            saveUsers(
                users
            );



            /* SAVE SESSION */

            if(remember){

                saveCurrentUser(
                    user
                );

            }else{

                sessionStorage.setItem(
                    SESSION_KEY,
                    JSON.stringify(
                        user
                    )
                );

            }



            showMessage(
                message,
                "Login successful! Redirecting...",
                "success"
            );


            setTimeout(
                () => {

                    window.location.href =
                        "rank.html";

                },
                700
            );

        }
    );

}



/* =========================================================
   LOGOUT BUTTON SUPPORT
========================================================= */

function setupLogoutButtons(){

    document
        .querySelectorAll(
            "[data-logout]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                logout
            );

        });

}



/* =========================================================
   CURRENT USER
========================================================= */

function getLoggedInUser(){

    let user =
        getCurrentUser();


    if(!user){

        try{

            user =
                JSON.parse(
                    sessionStorage.getItem(
                        SESSION_KEY
                    )
                );

        }catch(error){

            user = null;

        }

    }


    return user;

}



/* =========================================================
   PROTECT PAGE
========================================================= */

function requireLogin(){

    const user =
        getLoggedInUser();


    if(!user){

        window.location.href =
            "login-user.html";

        return false;

    }


    return true;

}



/* =========================================================
   AUTO REDIRECT IF ALREADY LOGGED IN
========================================================= */

function redirectLoggedInUser(){

    const user =
        getLoggedInUser();


    if(
        user &&
        (
            location.pathname.endsWith(
                "login-user.html"
            )

            ||

            location.pathname.endsWith(
                "register-user.html"
            )
        )
    ){

        window.location.href =
            "rank.html";

    }

}



/* =========================================================
   PUBLIC API
========================================================= */

window.VEXTRA_AUTH = {

    getUsers,

    saveUsers,

    getLoggedInUser,

    requireLogin,

    logout,

    generateID

};



/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupRegistration();

        setupLogin();

        setupPasswordStrength();

        setupPasswordToggles();

        setupLogoutButtons();

        redirectLoggedInUser();

        localStorage.setItem(
            VERSION_KEY,
            "1.0"
        );

    }
);

})();