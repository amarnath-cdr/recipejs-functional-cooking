const RecipeApp = (() => {

  // ==============================
  // Recipe Data
  // ==============================

  const recipes = [
    {
      id: 1,
      title: "Spaghetti",
      time: 20,
      difficulty: "easy",
      description: "Simple pasta with garlic and olive oil.",
      category: "pasta",
      ingredients: ["Pasta", "Garlic", "Olive oil"],
      steps: ["Boil pasta", "Heat oil", "Mix together"]
    },
    {
      id: 2,
      title: "Butter Chicken",
      time: 60,
      difficulty: "medium",
      description: "Creamy Indian chicken curry.",
      category: "curry",
      ingredients: ["Chicken", "Spices", "Butter"],
      steps: [
        {
          text: "Marinate chicken",
          substeps: ["Add yogurt", "Add spices"]
        },
        "Cook gravy",
        "Combine and simmer"
      ]
    }
  ];

  // ==============================
  // State
  // ==============================

  let currentFilter = "all";
  let currentSort = null;
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let debounceTimer;

  const recipeContainer = document.querySelector("#recipe-container");
  const counterElement = document.querySelector("#recipe-counter");
  const searchInput = document.querySelector("#search-input");
  const clearBtn = document.querySelector("#clear-search");

  // ==============================
  // Recursive Steps Renderer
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
  // Create Card
  // ==============================

  const createRecipeCard = (recipe) => {
    return `
      <div class="recipe-card">
        <h3>
          ${recipe.title}
          <button class="favorite-btn ${favorites.includes(recipe.id) ? "active" : ""}" 
                  data-id="${recipe.id}">
            ♥
          </button>
        </h3>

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
  // Render
  // ==============================

  const renderRecipes = (recipeArray) => {
    recipeContainer.innerHTML = recipeArray.map(createRecipeCard).join("");
  };

  // ==============================
  // Search
  // ==============================

  const applySearch = (recipes, query) => {
    if (!query) return recipes;

    const lower = query.toLowerCase();

    return recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(lower) ||
      recipe.description.toLowerCase().includes(lower) ||
      recipe.ingredients.some(i => i.toLowerCase().includes(lower))
    );
  };

  // ==============================
  // Filter
  // ==============================

  const filterRecipes = (recipes, type) => {
    switch (type) {
      case "easy":
      case "medium":
      case "hard":
        return recipes.filter(r => r.difficulty === type);
      case "quick":
        return recipes.filter(r => r.time < 30);
      case "favorites":
        return recipes.filter(r => favorites.includes(r.id));
      default:
        return recipes;
    }
  };

  // ==============================
  // Sort
  // ==============================

  const sortRecipes = (recipes, type) => {
    const copy = [...recipes];
    switch (type) {
      case "name":
        return copy.sort((a, b) => a.title.localeCompare(b.title));
      case "time":
        return copy.sort((a, b) => a.time - b.time);
      default:
        return recipes;
    }
  };

  // ==============================
  // Counter
  // ==============================

  const updateCounter = (shown) => {
    counterElement.textContent = `Showing ${shown} of ${recipes.length} recipes`;
  };

  // ==============================
  // Toggle Favorite
  // ==============================

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }

    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    updateDisplay();
  };

  // ==============================
  // Update Display
  // ==============================

  const updateDisplay = () => {
    let updated = applySearch(recipes, searchQuery);
    updated = filterRecipes(updated, currentFilter);
    updated = sortRecipes(updated, currentSort);

    updateCounter(updated.length);
    renderRecipes(updated);
  };

  // ==============================
  // Event Delegation
  // ==============================

  recipeContainer.addEventListener("click", (e) => {

    const card = e.target.closest(".recipe-card");
    if (!card) return;

    if (e.target.classList.contains("toggle-ingredients")) {
      card.querySelector(".ingredients").classList.toggle("hidden");
    }

    if (e.target.classList.contains("toggle-steps")) {
      card.querySelector(".steps").classList.toggle("hidden");
    }

    if (e.target.classList.contains("favorite-btn")) {
      const id = Number(e.target.dataset.id);
      toggleFavorite(id);
    }
  });

  // ==============================
  // Filters & Sort Listeners
  // ==============================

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

  // ==============================
  // Search (Debounced)
  // ==============================

  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value;
      clearBtn.classList.toggle("hidden", !searchQuery);
      updateDisplay();
    }, 300);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearBtn.classList.add("hidden");
    updateDisplay();
  });

  // ==============================
  // Init
  // ==============================

  const init = () => {
    updateDisplay();
  };

  return { init };

})();

RecipeApp.init();