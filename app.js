// Recipe Data
const recipes = [
  {
    id: 1,
    title: "Spaghetti",
    time: 20,
    difficulty: "easy",
    description: "Simple pasta with garlic and olive oil.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Veg Stir Fry",
    time: 25,
    difficulty: "easy",
    description: "Healthy vegetables cooked quickly.",
    category: "vegetarian"
  },
  {
    id: 3,
    title: "Butter Chicken",
    time: 60,
    difficulty: "medium",
    description: "Creamy Indian chicken curry.",
    category: "curry"
  },
  {
    id: 4,
    title: "Paneer Tikka",
    time: 45,
    difficulty: "medium",
    description: "Grilled paneer with spices.",
    category: "starter"
  },
  {
    id: 5,
    title: "Biryani",
    time: 75,
    difficulty: "hard",
    description: "Layered rice dish with spices.",
    category: "rice"
  },
  {
    id: 6,
    title: "Chocolate Cake",
    time: 90,
    difficulty: "hard",
    description: "Rich and moist chocolate cake.",
    category: "dessert"
  },
  {
    id: 7,
    title: "Caesar Salad",
    time: 15,
    difficulty: "easy",
    description: "Fresh salad with dressing.",
    category: "salad"
  },
  {
    id: 8,
    title: "Fried Rice",
    time: 35,
    difficulty: "medium",
    description: "Rice cooked with vegetables and sauce.",
    category: "rice"
  }
];

// Select container
const recipeContainer = document.querySelector("#recipe-container");

// Create card
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// Render function
const renderRecipes = (recipeArray) => {
  const html = recipeArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = html;
};

// Initialize
renderRecipes(recipes);

const RecipeApp = (() => {

  // ==============================
  // Recipe Data (Enhanced)
  // ==============================

  const recipes = [
    {
      id: 1,
      title: "Spaghetti",
      time: 20,
      difficulty: "easy",
      description: "Simple pasta with garlic and olive oil.",
      category: "pasta",
      ingredients: ["Pasta", "Garlic", "Olive oil", "Chili flakes"],
      steps: [
        "Boil pasta",
        "Heat oil",
        "Add garlic",
        "Mix pasta with oil"
      ]
    },
    {
      id: 2,
      title: "Butter Chicken",
      time: 60,
      difficulty: "medium",
      description: "Creamy Indian chicken curry.",
      category: "curry",
      ingredients: ["Chicken", "Tomato puree", "Butter", "Spices"],
      steps: [
        {
          text: "Marinate chicken",
          substeps: [
            "Add yogurt",
            "Add spices",
            "Rest for 30 minutes"
          ]
        },
        "Cook gravy",
        "Combine and simmer"
      ]
    },
    {
      id: 3,
      title: "Biryani",
      time: 75,
      difficulty: "hard",
      description: "Layered rice dish with spices.",
      category: "rice",
      ingredients: ["Rice", "Chicken", "Spices", "Onions"],
      steps: [
        {
          text: "Prepare rice",
          substeps: [
            "Wash rice",
            "Boil rice until 70% cooked"
          ]
        },
        {
          text: "Prepare masala",
          substeps: [
            "Fry onions",
            "Add spices",
            "Cook chicken"
          ]
        },
        "Layer and steam"
      ]
    }
  ];

  // ==============================
  // State
  // ==============================

  let currentFilter = "all";
  let currentSort = null;

  const recipeContainer = document.querySelector("#recipe-container");

  // ==============================
  // Recursive Step Renderer
  // ==============================

  const renderSteps = (steps) => {
    let html = "<ul>";

    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li>${step}</li>`;
      } else {
        html += `<li>${step.text}`;
        if (step.substeps) {
          html += renderSteps(step.substeps);
        }
        html += "</li>";
      }
    });

    html += "</ul>";
    return html;
  };

  // ==============================
  // Create Recipe Card
  // ==============================

  const createRecipeCard = (recipe) => {
    return `
      <div class="recipe-card" data-id="${recipe.id}">
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
          <span>⏱️ ${recipe.time} min</span>
          <span class="difficulty ${recipe.difficulty}">
            ${recipe.difficulty}
          </span>
        </div>
        <p>${recipe.description}</p>

        <button class="toggle-ingredients">Show Ingredients</button>
        <button class="toggle-steps">Show Steps</button>

        <div class="ingredients hidden">
          <ul>
            ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
          </ul>
        </div>

        <div class="steps hidden">
          ${renderSteps(recipe.steps)}
        </div>
      </div>
    `;
  };

  // ==============================
  // Render Recipes
  // ==============================

  const renderRecipes = (recipeArray) => {
    recipeContainer.innerHTML =
      recipeArray.map(createRecipeCard).join("");
  };

  // ==============================
  // Filter
  // ==============================

  const filterRecipes = (recipes, filterType) => {
    switch (filterType) {
      case "easy":
      case "medium":
      case "hard":
        return recipes.filter(r => r.difficulty === filterType);
      case "quick":
        return recipes.filter(r => r.time < 30);
      default:
        return recipes;
    }
  };

  // ==============================
  // Sort (No Mutation)
  // ==============================

  const sortRecipes = (recipes, sortType) => {
    const sorted = [...recipes];

    switch (sortType) {
      case "name":
        return sorted.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
      case "time":
        return sorted.sort((a, b) => a.time - b.time);
      default:
        return recipes;
    }
  };

  // ==============================
  // Update Display
  // ==============================

  const updateDisplay = () => {
    let updated = filterRecipes(recipes, currentFilter);
    updated = sortRecipes(updated, currentSort);
    renderRecipes(updated);
  };

  // ==============================
  // Event Delegation
  // ==============================

  const handleCardClicks = (e) => {
    const card = e.target.closest(".recipe-card");
    if (!card) return;

    if (e.target.classList.contains("toggle-ingredients")) {
      card.querySelector(".ingredients").classList.toggle("hidden");
    }

    if (e.target.classList.contains("toggle-steps")) {
      card.querySelector(".steps").classList.toggle("hidden");
    }
  };

  const init = () => {

    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        updateDisplay();
      });
    });

    document.querySelectorAll("[data-sort]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;
        updateDisplay();
      });
    });

    recipeContainer.addEventListener("click", handleCardClicks);

    updateDisplay();
  };

  return { init };

})();

// Start App
RecipeApp.init();