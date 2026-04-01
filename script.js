const ingredientOne = document.getElementById("ingredient-1");
const ingredientTwo = document.getElementById("ingredient-2");
const ingredientThree = document.getElementById("ingredient-3");
const cookButton = document.getElementById("cook-btn");
const recipeCard = document.getElementById("recipe-card");
const dishNameElement = document.getElementById("dish-name");
const recipeStepsElement = document.getElementById("recipe-steps");
const errorMessage = document.getElementById("error-message");

function capitalize(value) {
  const clean = value.trim().toLowerCase();
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function buildDishName(a, b, c) {
  const formats = [
    `${a} & ${b} ${c} Royale`,
    `Golden ${a}-${b} ${c} Delight`,
    `${c}-Kissed ${a} and ${b} Medley`,
    `Velvet ${a}, ${b} & ${c} Surprise`
  ];

  const randomIndex = Math.floor(Math.random() * formats.length);
  return formats[randomIndex];
}

function buildRecipeSteps(a, b, c) {
  return [
    `Chop the ${a}, ${b}, and ${c}. Heat a pan with a drizzle of oil and toast everything for 2 minutes to wake up the flavors.`,
    `Add salt, pepper, and a pinch of chili flakes. Stir well and cook on medium heat until the ingredients soften and smell rich.`,
    `Plate it hot, finish with fresh herbs or a squeeze of lemon, and serve your ${a}-${b}-${c} creation proudly.`
  ];
}

function clearRecipe() {
  recipeCard.classList.add("hidden");
  dishNameElement.textContent = "";
  recipeStepsElement.innerHTML = "";
}

cookButton.addEventListener("click", () => {
  const first = ingredientOne.value.trim();
  const second = ingredientTwo.value.trim();
  const third = ingredientThree.value.trim();

  if (!first || !second || !third) {
    errorMessage.textContent = "Please enter all three ingredients first.";
    clearRecipe();
    return;
  }

  errorMessage.textContent = "";

  const a = capitalize(first);
  const b = capitalize(second);
  const c = capitalize(third);

  dishNameElement.textContent = buildDishName(a, b, c);
  const steps = buildRecipeSteps(a, b, c);

  recipeStepsElement.innerHTML = "";
  steps.forEach((step) => {
    const stepItem = document.createElement("li");
    stepItem.textContent = step;
    recipeStepsElement.appendChild(stepItem);
  });

  recipeCard.classList.remove("hidden");
});
