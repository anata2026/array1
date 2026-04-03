/*
  The code below:
1.Create an empty array to use as a shopping list.
2.Add Milk, Bread, and Apples to your list.
3.Update "Bread" with Bananas and Eggs.
4.Remove the last item from the array and output it into the console.
5.Sort the list alphabetically.
6.Find and output the index value of Milk.
7.After Bananas, add Carrots and Lettuce.
8.Create a new list containing Juice and Pop.
9.Combine both lists, adding the new list twice to the end of the first list.
10.Get the last index value of Pop and output it to the console.
*/

// 1. Create an empty array
let shoppingList = [];
console.log(shoppingList);

// 2. Add Milk, Bread, and Apples
shoppingList.push("Milk", "Bread", "Apples");
console.log(shoppingList);

// 3. Update "Bread" with Bananas and Eggs
let breadIndex = shoppingList.indexOf("Bread");
shoppingList.splice(breadIndex, 1, "Bananas", "Eggs");
console.log(shoppingList);

// 4. Remove the last item and output it
let removedItem = shoppingList.pop();
console.log("Removed item:", removedItem);

// 5. Sort the list alphabetically
shoppingList.sort();
console.log("Sorted list:", shoppingList);

// 6. Find and output index of Milk
let milkIndex = shoppingList.indexOf("Milk");
console.log("Index of Milk:", milkIndex);

// 7. After Bananas, add Carrots and Lettuce
let bananaIndex = shoppingList.indexOf("Bananas");
shoppingList.splice(bananaIndex + 1, 0, "Carrots", "Lettuce");
console.log(shoppingList);

// 8. Create new list with Juice and Pop
let newList = ["Juice", "Pop"];
console.log(newList);

// 9. Combine both lists (add new list twice)
shoppingList = shoppingList.concat(newList, newList);
console.log("Final list:", shoppingList);

// 10. Get last index of Pop
let lastPopIndex = shoppingList.lastIndexOf("Pop");
console.log("Last index of Pop:", lastPopIndex);