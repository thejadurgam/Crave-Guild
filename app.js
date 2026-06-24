const recipes = [ 
  {
    id: 1,
    title: "Spaghetti Carbonara",
    cuisine: "Italian",
    author: "Marco Romano",
    imageUrl: "images/Spaghetti.jpg",
    ingredients: ["200g spaghetti", "100g pancetta", "2 large eggs", "50g pecorino cheese"],
    steps: ["Cook the spaghetti.", "Fry the pancetta.", "Mix eggs and cheese.", "Combine all together."],
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: "2",
    difficulty: "Medium",
    dietary: ["Gluten-Free"],
    likes: 43,
    comments: 7,
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    cuisine: "Indian",
    author: "Priya Sharma",
    imageUrl: "images/Chicken-Tikka-Masala.jpg",
    ingredients: ["500g chicken", "1 cup yogurt", "2 tbsp masala"],
    steps: ["Marinate chicken.", "Grill chicken.", "Prepare sauce and mix."],
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: "3",
    difficulty: "Medium",
    dietary: ["Gluten-Free"],
    likes: 34,
    comments: 7,
  },
  {
    id: 3,
    title: "Hamburgers",
    cuisine: "American",
    author: "Johnson",
    imageUrl: "images/American-Hamburgers.jpg",
    ingredients: ["2 Buns", "Sauce", "Meat", "Cheese", "Onions"],
    steps: ["Cook meat cutlet.", "Lay buns on grill.", "Spread sauce on buns.", "Collect them all."],
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: "2",
    difficulty: "Easy",
    dietary: ["Dairy-Free"],
    likes: 52,
    comments: 7,
  }
];

function normalizeIngredientInputs() {
  document.querySelectorAll(".ingredients .ing-type").forEach(div => {
    const inputs = Array.from(div.querySelectorAll("input"));
    if (inputs[0] && !inputs[0].classList.contains("qty")) inputs[0].classList.add("qty");
    if (inputs[1] && !inputs[1].classList.contains("ingName")) inputs[1].classList.add("ingName");
  });
}

function showPage(pageClass) {
  document.querySelectorAll(".page").forEach(p => (p.style.display = "none"));
  document.querySelector("." + pageClass).style.display = "block";
}

const recipeCardsContainer = document.querySelector(".recipe-cards");

let recipeCountDisplay = document.querySelector(".recipe-count");
if (!recipeCountDisplay) {
  const filtersSection = document.querySelector(".filters") || document.querySelector(".searchBar");
  filtersSection.insertAdjacentElement("afterend", recipeCountDisplay);
}

function renderRecipes(recipeList) {
  recipeCardsContainer.innerHTML = "";
  recipeList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipeCard";
    card.innerHTML = `
      <div id="image">
        <img src="${recipe.imageUrl}" alt="${recipe.title}" width="255" height="260" 
             style="border-top-left-radius: 20px; border-top-right-radius: 20px;">
      </div>
      <div class="recipeDetails">
        <h3><strong>${recipe.title}</strong></h3>
        <p style="color: rgb(84, 83, 83); font-size: small;"><i>by ${recipe.author}</i></p>
        <a href="#" id="cuisineType">${recipe.cuisine}</a>
        <div class="list">
            <p>🍴 ${recipe.ingredients.length} ingredients</p>
            <p>📋 ${recipe.steps.length} steps</p>
        </div>
        <div class="share">
            <p>🖤 ${recipe.likes || 0}</p>
            <p>🔗 Share</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => showDetails(recipe.id));
    recipeCardsContainer.appendChild(card);
  });
  recipeCountDisplay.textContent = `showing ${recipeList.length} of ${recipes.length} recipes`;

}

function showDetails(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) return;

  document.querySelector(".recipe-sec img").src = recipe.imageUrl;
  document.querySelector(".recipeHeader h1").textContent = recipe.title;
  document.querySelector(".recipeHeader div i").textContent = "by " + recipe.author;
  document.querySelector(".recipeHeader .tag").textContent = recipe.cuisine;

  const descCard = document.querySelectorAll(".leftSection .card")[0];
  descCard.innerHTML = `<h3>📖 Description</h3><p>${recipe.description || "Enjoy the food."}</p>`;

  const ingCard = document.querySelectorAll(".leftSection .card")[1];
  ingCard.innerHTML = "<h3>🧾 Ingredients</h3>";
  recipe.ingredients.forEach(i => {
    const p = document.createElement("p");
    p.id = "p-card";
    p.textContent = i;
    ingCard.appendChild(p);
  });

  const stepCard = document.querySelectorAll(".leftSection .card")[2];
  stepCard.innerHTML = "<h3>📝 Instructions</h3>";
  recipe.steps.forEach((s, idx) => {
    const p = document.createElement("p");
    p.id = "p-card";
    p.textContent = `${idx + 1}️⃣ ${s}`;
    stepCard.appendChild(p);
  });

  const tipsCard = document.querySelectorAll(".leftSection .card")[3];
  tipsCard.innerHTML = `<h3>💡 Chef's Tips</h3><p>${recipe.tips || "Patience is key."}</p>`;

  const commentsCard = document.querySelectorAll(".leftSection .card")[4];
  commentsCard.querySelector("hr + .comment")?.remove();

  const infoCard = document.querySelector(".rightSection .infoCard");
  infoCard.innerHTML = `
    <h3>Recipe Info</h3>
    <div class="pInfo-1">
      <div id="p-info1">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.prepTime || "-"}</p>
        <p style="font-size: small;">Prep Time</p>
      </div>
      <div id="p-info2">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.cookTime || "-"}</p>
        <p style="font-size: small;">Cook Time</p>
      </div>
    </div>
    <div class="pInfo-2">
      <div id="p-info3">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.servings || "-"}</p>
        <p style="font-size: small;">Servings</p>
      </div>
      <div id="p-info4">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.difficulty || "-"}</p>
        <p style="font-size: small;">Difficulty</p>
      </div>
    </div>
    ${(recipe.dietary || []).map(d => `<span class="tagGreen">${d}</span>`).join(" ")}
  `;

  const statsCard = document.querySelectorAll(".rightSection .infoCard")[1];
  statsCard.innerHTML = `
    <h3>Recipe Stats</h3>
    <div class="pInfo-1">
      <div id="p-info1" style="padding: 20px 30px;">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.ingredients.length}</p>
        <p style="font-size: small;">Ingredients</p>
      </div>
      <div id="p-info2" style="padding: 20px 30px;">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.steps.length}</p>
        <p style="font-size: small;">Steps</p>
      </div>
    </div>
    <div class="pInfo-2">
      <div id="p-info3">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.likes || 0}</p>
        <p style="font-size: small;">Likes</p>
      </div>
      <div id="p-info4">
        <p style="color: rgb(31,132,233); font-size: x-large; font-weight: bolder;">${recipe.comments || 0}</p>
        <p style="font-size: small;">Comments</p>
      </div>
    </div>
  `;

  showPage("detailPage");
}

const searchInput = document.querySelector(".searchBar input");
const filterButtons = document.querySelectorAll(".filters button");

searchInput.addEventListener("input", e => {
  const term = e.target.value.toLowerCase();
  const filtered = recipes.filter(r => r.title.toLowerCase().includes(term));
  renderRecipes(filtered);
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cuisine = btn.textContent;
    if (cuisine === "All") renderRecipes(recipes);
    else renderRecipes(recipes.filter(r => r.cuisine === cuisine));
  });
});

document.getElementById("add-ing").addEventListener("click", () => {
  const ingDiv = document.createElement("div");
  ingDiv.className = "ing-type";
  ingDiv.innerHTML = `
    <input type="text" placeholder="1 cup" class="qty" style="width: 125px; height: 40px; border: 1px solid lightgray; border-radius: 5px; padding: 10px;">
    <input type="text" placeholder="e.g., ingredient name" class="ingName" style="width: 725px; height: 40px; border: 1px solid lightgray; border-radius: 5px; padding: 10px;">
  `;
  document.querySelector(".ingredients").insertBefore(ingDiv, document.getElementById("add-ing"));
});

document.getElementById("add-step").addEventListener("click", () => {
  const stepDiv = document.createElement("div");
  stepDiv.className = "textClass";
  const stepCount = document.querySelectorAll(".instruct-recipe .textClass").length + 1;
  stepDiv.innerHTML = `
    <p>${stepCount}️⃣</p>
    <textarea placeholder="Describe this step..." class="stepText"></textarea>
  `;
  document.querySelector(".instruct-recipe").insertBefore(stepDiv, document.getElementById("add-step"));
});

document.querySelectorAll(".addRecipe").forEach(btn =>
  btn.addEventListener("click", () => showPage("createPage"))
);

document.querySelector(".header2 .back").addEventListener("click", () => showPage("galleryPage"));
document.querySelector(".header3 .backBtn").addEventListener("click", () => showPage("galleryPage"));

const pages = document.querySelectorAll(".page");

function showPage(pageClass) {
  pages.forEach(page => {
    page.style.display = page.classList.contains(pageClass) ? "block" : "none";
  });
}

showPage("galleryPage");

const loginBtn = document.getElementById("login-page");
const registerBtn = document.getElementById("register");
const backButtons = document.querySelectorAll(".back");
const noAccLink = document.getElementById("noAcc");
const alreadyLogLink = document.getElementById("already-log");
const addRecipeBtn = document.querySelector(".addRecipe");
const loginActionBtn = document.querySelector(".loginBtn");
const createAccountBtn = document.querySelector(".createBtn");
const navButtons = document.querySelector(".navButtons");
let currentUser = null;

if (loginBtn) {
  loginBtn.addEventListener("click", () => showPage("loginPage"));
}

if (registerBtn) {
  registerBtn.addEventListener("click", () => showPage("registerPage"));
}

if (noAccLink) {
  noAccLink.addEventListener("click", e => {
    e.preventDefault();
    showPage("registerPage");
  });
}

if (alreadyLogLink) {
  alreadyLogLink.addEventListener("click", e => {
    e.preventDefault();
    showPage("loginPage");
  });
}

backButtons.forEach(btn => {
  btn.addEventListener("click", () => showPage("galleryPage"));
});

const forgotPasswordLink = document.getElementById("forgotPassword");
if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("resetPassword");
  });
}

const backToLoginLink = document.getElementById("back-log");
if (backToLoginLink) {
  backToLoginLink.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("loginPage");
  });
}

const sendResetBtn = document.querySelector(".sendResetBtn");
if (sendResetBtn) {
  sendResetBtn.addEventListener("click", () => {
    const emailInput = document.getElementById("resetForm").value.trim();
    if (emailInput) {
      alert(`Password reset instructions sent to ${emailInput}`);
    } else {
      alert("Please enter your email address.");
    }
  });
}


if (loginActionBtn) {
  loginActionBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email && password) {
      currentUser = email.split("@")[0];
      alert(`Welcome back, ${currentUser}!`);
      showPage("galleryPage");
      updateNavForLoggedInUser();
    } else {
      alert("Please enter both email and password.");
    }
  });
}

if (createAccountBtn) {
  createAccountBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();

    if (name && email && password) {
      alert("Account created successfully! Redirecting to login...");
      showPage("loginPage");
    } else {
      alert("Please fill all the fields.");
    }
  });
}

function updateNavForLoggedInUser() {
  navButtons.innerHTML = "";
  const addBtn = document.createElement("button");
  addBtn.className = "addRecipe";
  addBtn.textContent = "+ Add Recipe";
  const userBtn = document.createElement("button");
  userBtn.className = "userButton";
  userBtn.textContent = currentUser || "User";
  const popover = document.createElement("div");
  popover.className = "userPopover";
  popover.innerHTML = `
      <p id="myProfile">👤 My Profile</p>
      <br>
      <p id="logout">➡️ Logout</p>
  `;
  popover.style.display = "none";
  popover.style.position = "absolute";
  popover.style.top = "55px";
  popover.style.right = "10px";
  popover.style.background = "white";
  popover.style.border = "1px solid lightgray";
  popover.style.borderRadius = "10px";
  popover.style.padding = "10px 15px";
  popover.style.boxShadow = "0px 4px 8px rgba(0,0,0,0.1)";
  popover.style.zIndex = "10";

  navButtons.appendChild(addBtn);
  navButtons.appendChild(userBtn);
  navButtons.appendChild(popover);

  userBtn.addEventListener("click", () => {
    popover.style.display = popover.style.display === "none" ? "block" : "none";
  });

  document.addEventListener("click", (e) => {
    if (!userBtn.contains(e.target) && !popover.contains(e.target)) {
      popover.style.display = "none";
    }
  });

  addBtn.addEventListener("click", () => {
    showPage("createPage");
  });

  popover.querySelector("#logout").addEventListener("click", () => {
    currentUser = null;
    alert("You have logged out.");
    resetNavToDefault();
    showPage("galleryPage");
  });

  popover.querySelector("#myProfile").addEventListener("click", () => {
    alert(`Profile: ${currentUser}\n(Feature coming soon!)`);
  });
}

function resetNavToDefault() {
  navButtons.innerHTML = `
    <button class="addRecipe" style="display: none;">+ Add Recipe</button>
    <button id="login-page">Login</button>
    <button id="register">Register</button>
  `;

  document.getElementById("login-page").addEventListener("click", () => showPage("loginPage"));
  document.getElementById("register").addEventListener("click", () => showPage("registerPage"));
}

document.getElementById("create-recipe").addEventListener("click", () => {
  const title = document.getElementById("cookie").value.trim();
  const author = document.getElementById("input-type").value.trim();
  const cuisine = document.getElementById("newCuisine").value;
  const description = document.getElementById("textArea").value.trim();

  const prepTime = (document.getElementById("prepTime")?.value || document.querySelector("#basicInfo-recipe input[placeholder*='Prep']")?.value || "").trim();
  const cookTime = (document.getElementById("cookTime")?.value || document.querySelector("#basicInfo-recipe input[placeholder*='Cook']")?.value || "").trim();
  const servings = (document.getElementById("servings")?.value || document.querySelector("#basicInfo-recipe input[placeholder*='people']")?.value || "").trim();
  const difficulty = (document.querySelector(".difficulty select")?.value || "").trim();
  const tips = (document.getElementById("tips")?.value || "").trim();

  const ingredients = [];
  document.querySelectorAll(".ingredients .ing-type").forEach(div => {
    const inputs = Array.from(div.querySelectorAll("input"));
    const qty = (inputs[0] && inputs[0].value.trim()) || "";
    const name = (inputs[1] && inputs[1].value.trim()) || "";
    if (name) ingredients.push((qty ? qty + " " : "") + name);
  });

  const steps = [];
  document.querySelectorAll(".instruct-recipe .textClass textarea").forEach(t => {
    if (t.value.trim()) steps.push(t.value.trim());
  });

  const dietary = [];
  document.querySelectorAll(".diet input[type=checkbox]").forEach(cb => {
    if (cb.checked) dietary.push(cb.parentElement.textContent.trim());
  });

  if (!title || !author || !cuisine) {
    alert("⚠️ Please fill in required fields: Title, Author, Cuisine.");
    return;
  }

  const newRecipe = {
    id: recipes.length + 1,
    title,
    cuisine,
    author,
    imageUrl: "images/mixed-vegetable-curry.jpg",
    description,
    ingredients,
    steps,
    prepTime,
    cookTime,
    servings,
    difficulty,
    dietary,
    likes: 0,
    comments: 0,
    tips
  };

  recipes.push(newRecipe);
  renderRecipes(recipes);
  showPage("galleryPage");
});

document.querySelector(".likeBtn").addEventListener("click", e => (e.target.textContent = "❤️ Liked!"));
document.querySelector(".shareBtn").addEventListener("click", () => alert("🔗 Link copied!"));
document.querySelector(".commentBtn").addEventListener("click", () => {
  const textarea = document.querySelector(".card textarea");
  const text = textarea.value.trim();

  if (!text) {
    alert("⚠️ Please enter a comment before posting.");
    return;
  }

  const commentsCard = document.querySelectorAll(".leftSection .card")[4];
  if (commentsCard) {
    const commentDiv = document.createElement("div");
    commentDiv.className = "comment";
    commentDiv.innerHTML = `
      <div id="commentDate">
        <p><strong>You</strong></p>
        <p>(${new Date().toLocaleDateString()})</p>
      </div>
      <p>${text}</p>
    `;
    commentsCard.appendChild(commentDiv);
  }

  if (currentRecipeId) {
    const r = recipes.find(x => x.id === currentRecipeId);
    if (r) r.comments = (r.comments || 0) + 1;
    showDetails(currentRecipeId);
  }

  textarea.value = "";
});

normalizeIngredientInputs();
showPage("galleryPage");
renderRecipes(recipes);
