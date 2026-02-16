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