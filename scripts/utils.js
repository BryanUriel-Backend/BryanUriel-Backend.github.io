
function createTemplateCard(templateName, mealImage, mealName, page, param) {
  const template = document.getElementById(templateName).content;
  template.querySelector("img").setAttribute("src", mealImage);
  template.querySelector("h5").textContent = mealName;
  template
    .querySelector("a")
    .setAttribute("href", `./${page}.html?${param}=${mealName}`);
  return template;
}

async function getAllRecipes() {
  try {
    let response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );

    if (!response.ok) {
      throw new Error(response.statusText);
    } else {
      let data = await response.json();
      return data;
    }
  } catch (ex) {
    throw new Error(`Api response ${ex}`);
  }
}

async function getAllCategories(category) {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    if (!response.ok) {
      throw new Error(`Api response ${response.statusText}`);
    } else {
      let categories = await response.json();
      return categories;
    }
  } catch (ex) {
    throw new Error(`Api error`);
  }
}

function getMealIngredients(meal, listIngredientsId) {
  let i = 1;
  let ingredientsArray = [];
  let listIngredients = document.getElementById(listIngredientsId);
  let li = document.createElement("li");

  for (const ingredient in meal) {
    if (
      i <= 20 &&
      meal["strIngredient" + i] !== "" &&
      meal["strIngredient" + i] !== null
    ) {
      ingredientsArray.push(meal["strIngredient" + i]);
    }
    i++;
  }
  return ingredientsArray;
}

function getIngredientsImages(ingredients) {
  let ingredientsArray = ingredients;
  let ingredientsImages = [];

  for (const ingredient of ingredients) {
    let ingredientsWithoutSpaces = ingredient.split(" ");

    if (ingredientsWithoutSpaces.length === 1)
      ingredientsImages.push(
        `https://www.themealdb.com/images/ingredients/${ingredientsWithoutSpaces[0]}.png`
      );
    else
      ingredientsImages.push(
        `https://www.themealdb.com/images/ingredients/${ingredientsWithoutSpaces[0]}_${ingredientsWithoutSpaces[1]}.png`
      );
  }
  return ingredientsImages;
}

async function getMeal(mealName) {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
    );
    if (!response.ok) {
      throw new Error(`Api response ${response.statusText}`);
    } else {
      let meal = await response.json();
      return meal;
    }
  } catch (ex) {
    throw new Error(ex);
  }
}

function setInfoProductDetail(
  mealImage,
  mealName,
  instructions,
  mealImageId,
  mealNameId,
  listInstructionsId
) {
  document.getElementById(mealImageId).setAttribute("src", mealImage);
  document.getElementById(mealNameId).textContent = mealName;
  let listInstructions = document.getElementById(listInstructionsId);
  for (const instruction of instructions) {
    let li = document.createElement("li");
    if (instruction !== "") {
      li.textContent = instruction.trim();
      li.setAttribute("class", "text-start list-group-item font-monospace");
      listInstructions.appendChild(li);
    }
  }
}

async function getLists(list) {
    try{
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?${list}=list`);
        if(!response.ok) {
            throw new Error(response.statusText);
        } else {
            let list = await response.json();
            return list.meals;
        }
    } catch(ex) {
        console.log(ex);
    }
}

async function filterBy(filter, value) {
  try{
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?${filter}=${value}`)
        if(!response.ok) {
            throw new Error(response.statusText);
        } else {
            let filterBy = await response.json();
            return filterBy.meals;
        }
    } catch(ex) {
        console.log(ex);
    }
}

async function filterBy(filter, value, filter2, value2) {
  try{
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?${filter}=${value}&${filter2}=${value2}`)
        if(!response.ok) {
            throw new Error(response.statusText);
        } else {
            let filterBy = await response.json();
            return filterBy.meals;
        }
    } catch(ex) {
        console.log(ex);
    }
}

function fillSelectList(dataObject, selectList, str) {
    for (const data of dataObject) {
      if (data[str] !== "Unknown") {
        selectList.innerHTML += `<option value="${data[str]}">${data[str]}</option>`;
      }
    }
}

function getMealMeasure(meal) {
    let i = 1;
    let measureArray = [];
    for (const measure in meal) {
      if (i <= 20 && meal["strMeasure" + i] !== "") {
        measureArray.push(meal["strMeasure" + i]);
      }
      i++;
    }
    return measureArray;
}