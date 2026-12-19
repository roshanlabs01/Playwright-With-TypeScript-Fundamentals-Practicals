import { test, expect } from '@playwright/test'

test("Validate Product Table", async ({ page }) => {

  // Open the webpage
  await page.goto('https://sdetqa.vercel.app/autoplay.html');

  //Functional validations
  const firstTable = page.locator('table').first();
  const headers = firstTable.locator('thead th');
  const rows = firstTable.locator('tbody tr');

  console.log("Number of Rows:", await rows.count());
  console.log("Number of Columns:", await headers.count());



  // 1 & 2. Verify row and column count
  await expect(headers).toHaveCount(5)
  await expect(rows).toHaveCount(4)

  // 3. Read all data from 3rd row 
  // index 2 → 3rd row including header
  // Expected: Keyboard | Electronics | $79 | 0 | Out of Stock

  const thirdRowsCell = rows.nth(2).locator('td')
  console.log("Third row data:", await thirdRowsCell.allTextContents())

  expect(thirdRowsCell).toHaveText(["Keyboard", "Electronics", "$79", '0', "Out of Stock"])

  //4. Read all data from the table (excluding header)
  // Expected: 4 rows of product data
  const tableData: string[][] = [] //declaring 2d array as it has rows and columns
  const rowCount = await rows.count()
  console.log("Product Name \t Category \t Price  \tStock  \t Status");
  //  \t provides tab space

  for (let r = 0; r < rowCount; r++) {
    const cellValues = await rows.nth(r).locator('td').allInnerTexts(); // Get all cell values for the current row
    tableData.push(cellValues); // Store the cell values in the tableData array
    console.log(`Row ${r + 1}:`, cellValues);
  }
  console.log("Particular row:", tableData[3])


  //5. Print/Get all product names → Expected: Laptop, Mouse, Keyboard, Monitor

  const productNames = [];

  for (let r = 0; r < tableData.length; r++) {
    //console.log(tableData[r][0])
    productNames.push(tableData[r][0])
  }
  console.log("Product Names:", productNames)
  expect(productNames).toEqual(['Laptop', 'Mouse', 'Keyboard', 'Monitor']);


  //---------------
  /*   // Table ke data rows select karo; header row include nahi hogi(Use this if we donot have link with 4th steps)
  const productTable = page.getByRole('table').filter({
    has: page.getByRole('columnheader', { name: 'Product Name' })
  });
  
  const row = productTable.locator('tbody tr');
  console.log("Rows:", await rows.count()); // 4 aana chahiye
  
  const productNames: string[] = [];
  
  for (let r = 0; r < await row.count(); r++) {
    const name = await row.nth(r).locator('td').nth(0).innerText();
    productNames.push(name.trim());
  }
  
  console.log("Product Names:", productNames);
  expect(productNames).toEqual(['Laptop', 'Mouse', 'Keyboard', 'Monitor']); */


  //6. Print productsNames where Stock = 0 → Expected: Keyboard
  const outOfStock = [];
  for (let r = 0; r < tableData.length; r++) {
    if (tableData[r][3] === '0') {
      outOfStock.push(tableData[r][0])//[0] is the column name ProductName ie the keyboard
    }
  }
  console.log("Out-of stock products:", outOfStock)
  expect(outOfStock).toEqual(['Keyboard']);


  //7. Print products where Status = "In Stock" → Expected: Laptop, Mouse, Monitor
  const inStock = [];

  for (let r = 0; r < tableData.length; r++) {
    if (tableData[r][4] === 'In Stock') {
      inStock.push(tableData[r][0])//[0] is the column name ProductName
    }
  }
  console.log("In-Stock Products:", inStock)
  expect(inStock).toEqual(['Laptop', 'Mouse', 'Monitor']);

 //8 & 9
 //8. Count number of products "In Stock" → Expected: 3
 //9. Count number of products "Out of Stock" → Expected: 1

 expect(inStock.length).toBe(3);// because inStock is an array
 expect(outOfStock.length).toBe(1);// because OutOfStock is an array


//10 Get price of a specific product (e.g., Mouse) → Expected: $29

let mousePrice;
for(let r=0; r<tableData.length;r++)
{
  if(tableData[r][0]==='Mouse')
  {
  mousePrice = tableData[r][2]
  break;
  }
}

expect(mousePrice).toBe('$29')

//-----------------------------------------------------------------------
//Data Processing Validation
//11. Calculate total price of all products → Expected: 999 + 29 + 79 + 349 = 1456

let totalPrice=0;

for(let i=0;i<tableData.length;i++)
{
  totalPrice += Number(tableData[i][2].replace('$',''))// Convert the price string to a number and add it to totalPrice
}

expect(totalPrice).toBe(1456)

//12. Find product with highest price → Expected: Laptop ($999)
//13. Find product with lowest price → Expected: Mouse ($29)

let maxPrice=Number(tableData[0][2].replace('$',''));
let minPrice=Number(tableData[0][2].replace('$',''));


for(let i =1;i<tableData.length;i++)
{
  const price = Number(tableData[i][2].replace('$',''));

  if(price > maxPrice)
  {
    maxPrice = price;
  }

  if(price < minPrice)
  {
    minPrice =price;
  }
}

expect(maxPrice).toBe(999)
expect(minPrice).toBe(29)

  // 14. Print and Validate ProductsNames above $100
  const expensiveProducts = [];

  for (let i = 0; i < tableData.length; i++) {
    const price = Number(tableData[i][2].replace('$', '')); // Convert the price string to a number

    if (price > 100) {
      expensiveProducts.push(tableData[i][0]);
    } }
console.log('The expensive products are;',expensiveProducts)
  expect(expensiveProducts).toEqual(['Laptop', 'Monitor']);

  await page.close()

})