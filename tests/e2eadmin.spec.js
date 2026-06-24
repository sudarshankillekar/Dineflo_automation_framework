import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


const categories = [
  "Starters",
  "Main Course",
  "Biryani",
  "Pizza",
  "Burgers",
  "Desserts",
  "Beverages"
];

const menuItems = {
  Starters: ["Paneer Tikka", "Chicken 65", "Veg Manchurian"],
  "Main Course": ["Butter Chicken", "Dal Makhani", "Kadai Paneer"],
  Biryani: ["Chicken Biryani", "Veg Biryani", "Mutton Biryani"],
  Pizza: ["Margherita", "Farmhouse", "Pepperoni"],
  Burgers: ["Veg Burger", "Chicken Burger"],
  Desserts: ["Gulab Jamun", "Ice Cream"],
  Beverages: ["Coke", "Lassi", "Cold Coffee"]
};

const price = "220"

const category = faker.helpers.arrayElement(categories);
const item = faker.helpers.arrayElement(menuItems[category]);
let email_address;
let password;
let email_address_k;
let email_address_b;
// let order_id
let table_number 
const restaurantName = faker.company.name();
const ownerName = faker.person.fullName();
const k_staff_name = faker.person.fullName();
const b_staff_name = faker.person.fullName();

// http://localhost:3000/login
test.describe('e2e flows', async () => {
    test.describe.configure({ mode: 'serial' });
    test('e2e admin flow check', async ({ page }) => {
        email_address = faker.internet.email().toLowerCase().toString()
        email_address_k = faker.internet.email().toLowerCase().toString()
        email_address_b = faker.internet.email().toLowerCase().toString()
        // password = faker.string.alphanumeric({ length: 8 });
        password = "1234"
        await page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill('superadmin@platform.com')
        await page.locator('#password').fill('superadmin123')
        await page.locator('//button[text()="Sign In"]').click()
        await page.locator('li.toast').waitFor()
        await expect(page.locator('li.toast')).toBeVisible();
        await expect(page.locator('li.toast')).toHaveCount(0);
        await page.getByTestId('tab-restaurants').click()
        await page.getByPlaceholder('The Food Palace').fill(restaurantName)
        await page.getByPlaceholder('John Doe').fill(ownerName)
        await page.getByPlaceholder('owner@restaurant.com').fill(email_address)
        await page.locator('//input[@type="password"]').fill(password)
        await page.getByPlaceholder('Enter custom monthly amount').fill('1000')
        await page.getByTestId('create-restaurant-button').click();
        await expect(page.locator('li.toast')).toHaveText('Restaurant created successfully');
        await page.reload();
        await page.getByTestId('tab-restaurants').click()
        await page.locator('[data-testid*="restaurant-card-rest"]').last().scrollIntoViewIfNeeded();
        await expect(page.locator('[data-testid*="restaurant-card-rest"]').last()).toContainText(email_address);
        await expect(page.locator('[data-testid*="restaurant-card-rest"]').last()).toContainText('ACTIVE');
        // await expect(page.locator('[data-testid*="restaurant-card-rest"]').last()).toContainText('BASIC');
        await page.getByText('Logout').click()
    })
    
        // http://localhost:3000/login

      // http://localhost:3000/login

    test('e2e restaurant flow ', async ({ page }) => {
        await page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address)
        await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await expect(page.locator('//h1[text()="Admin Dashboard"]//following-sibling::p[text()="Welcome, "]')).toContainText('Welcome, '+ownerName);
        await page.getByText('Export Excel').click()
        await expect(page.getByText('Sales export downloaded')).toHaveText('Sales export downloaded')  
        await expect(page.getByText('Search Order ID')).toHaveText('Search Order ID') 
        await expect(page.locator('//button[text()="Search Order"]')).toHaveText('Search Order')
        await expect(page.getByText('Total Orders')).toHaveText('Total Orders')
        await expect(page.getByText('Revenue')).toHaveText('Revenue')
        await expect(page.getByText('Avg Order Value')).toHaveText('Avg Order Value')
        await expect(page.getByText('Occupied Tables')).toHaveText('Occupied Tables')
        await expect(page.getByText('Empty Tables')).toHaveText('Empty Tables')
        await expect(page.getByText('Most Selling Item')).toHaveText('Most Selling Item')
        await page.getByText('Menu').click()
        await expect(page.locator('li.toast')).toHaveCount(0);
        await expect(page.getByText('Add Category')).toHaveText('Add Category')
        await page.getByTestId('category-name-input').fill(category)
        await page.getByTestId('add-category-button').click()
        await expect(page.locator('li.toast')).toHaveText('Category created');
        await page.getByTestId('item-category-select').click();
        await expect(page.locator('[role="option"]')).toContainText(category);
        await page.locator('[role="option"]').filter({hasText: category}).click();
        await page.getByTestId('item-name-input').fill(menuItems.Pizza[0])
        await page.getByTestId('item-price-input').fill(price)
        await page.getByTestId('add-item-button').click()
        await expect(page.locator('li.toast')).toContainText(['Menu item created']);
        await expect(page.locator('[data-testid*="menu-item-card-item"]')).toContainText(menuItems.Pizza[0]);
        await expect(page.locator('//p[@class="text-xl font-bold text-primary"]')).toContainText(price);
        await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
        await page.getByRole('switch').click()
        await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
        await page.getByRole('switch').click()
        await expect(page.locator('[data-testid*="menu-item-card-item"]').filter({hasText: menuItems.Pizza[0]}).locator('[data-testid*="delete-item-item"]')).toBeVisible()
        // Staff Tab
        // kitchen staff
        await page.getByTestId('tab-staff').click()
        await page.getByPlaceholder('John Doe').fill(k_staff_name)
        await page.getByPlaceholder('staff@restaurant.com').fill(email_address_k)
        await page.getByTestId('staff-password-input').fill(password)
        await page.getByTestId('add-staff-button').click()
        await expect(page.locator('.font-semibold.text-lg').first()).toHaveText(k_staff_name);
        await expect(page.getByTestId(`staff-card-${email_address_k}`)).toContainText(email_address_k);
        await expect(page.locator('.text-xs.text-muted-foreground.mt-1.capitalize').first()).toHaveText('Kitchen Staff');
        //billing staff
        await page.getByPlaceholder('John Doe').fill(b_staff_name)
        await page.getByPlaceholder('staff@restaurant.com').fill(email_address_b)
        await page.getByTestId('staff-password-input').fill(password)
        await page.getByTestId('staff-role-select').click()
        await page.getByText('Billing Counter').click()
        await page.getByTestId('add-staff-button').click()
        await expect(page.locator('.font-semibold.text-lg').last()).toHaveText(k_staff_name);
        await expect(page.getByTestId(`staff-card-${email_address_b}`)).toContainText(email_address_b);
        await expect(page.locator('.text-xs.text-muted-foreground.mt-1.capitalize').last()).toHaveText('Billing Counter');
        // Settings tab
        await page.getByTestId('tab-settings').click()
        await page.getByPlaceholder('Optional GST number').fill('1234567890')
        await page.getByPlaceholder('Paste your Google review link').fill('www.google.com')
        await page.getByTestId('save-restaurant-settings').click()
        await page.pause()
        // Table Tab
        await page.getByTestId('tab-tables').click()
        await expect(page.getByText('Add Table')).toHaveText('Add Table')
        await page.getByTestId('table-number-input').fill("1");
        // await page.getByTestId('add-table-button').click();
        const [response] = await Promise.all([
            page.waitForResponse(res => res.url().includes('/api/tables') && res.status() === 200 && res.request().method() === 'POST',),
            await page.getByTestId('add-table-button').click()
        ]);
        const res = await response.json();
        const qr_code = await res.qr_code;
        console.log(qr_code);
        await page.getByTestId('table-number-input').fill("1");
        await page.getByTestId('add-table-button').click();
        await expect(page.locator('li.toast')).toContainText(['Table number 1 already exists.']);
        table_number  = await page.locator('//div[@class="font-semibold leading-none tracking-tight"and text()="Table "]').textContent()
        await expect(page.locator('//div[@class="font-semibold leading-none tracking-tight"and text()="Table "]')).toHaveText(table_number );
        await expect(page.getByText('Download QR')).toHaveText('Download QR');
        await expect(page.getByText('Delete Table')).toHaveText('Delete Table');
        await page.goto(qr_code);
        await page.locator("#customer-name").fill('Sudarshan killekar');
        await page.locator("#customer-phone").fill('8904356647');
        await page.getByText("Continue to Menu").click();
        await page.locator('[data-testid*=add-to-cart-item]').click()
        await page.getByRole('button', { name: '1 item added Tap to review' }).click()
        await page.getByRole('button').nth(1).click()
        await page.getByRole('button').first().click()
        await page.getByText("Place Order").click();
         await page.pause()
  //       await expect(page.getByText('Pending')).toHaveText('Pending');
  //      const text = await page
  // .locator('.font-semibold.text-2xl.tracking-tight')
  // .textContent();

  //       order_id = text?.split('#')[1]?.trim().toString()
  //       console.log(order_id)
  //       await page.pause()

    })

    
    test('e2e kitchen flow' ,async ({page})=>{

        page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address_k)
        console.log(email_address_k+' kitchen staff email')
       await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await expect(page.locator('//h1[text()="Kitchen Dashboard"]//following-sibling::p[text()="Welcome, "]')).toContainText('Welcome, '+k_staff_name);
        await expect(page.locator('//p[text()="Tables In Queue"]//following-sibling::p')).toHaveText('1')
        await expect(page.locator('.font-semibold.tracking-tight.text-xl')).toHaveText('Table 1')
        await expect(page.locator('.rounded-2xl.px-4.py-2.text-2xl.font-black.leading-none.shadow-sm.bg-red-100.text-red-700')).toHaveText('TOKEN #1')
        await expect(page.locator('.text-2xl.font-bold.leading-tight.text-foreground')).toHaveText('1x Margherita')
        await expect(page.getByText('New Order')).toHaveText('New Order')
        // await expect(page.locator('.text-base.font-semibold')).toHaveText(order_id)
        await page.locator("[data-testid*=accept-order]").click();
        await page.pause()
        // await expect(page.getByText('Preparing')).toHaveText('Preparing')
        await page.locator("[data-testid*=mark-prepared]").click();
        // await expect(page.getByText('DONE')).toHaveText('DONE')
        // await expect(page.getByText('Prepared')).toHaveText('Prepared')
        await expect(page.getByText('Ready for billing')).toHaveText('Ready for billing')
    })

    
     test('verify end to end billing counter ',async({page})=>{
        page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address_b)
        console.log(email_address_b+' billing staff email')
        await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await expect(page.locator('//h1[text()="Billing Counter"]//following-sibling::p[text()="Welcome, "]')).toContainText('Welcome, '+b_staff_name);
        // await expect(page.locator('//p[@class ="text-xs text-muted-foreground"]//preceding-sibling::p')).toHaveText(order_id)
        await expect(page.locator('//div[@class= "font-semibold tracking-tight text-lg"]')).toHaveText(table_number)
        await expect(page.getByText('Dine-In')).toHaveText('Dine-In')
        await page.getByText('Edit').click()
        await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').last().click()
        await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').first().click()
        await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').first().click()
        // await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').last().click()
        await page.getByText('Save Order Changes').click()
        await page.locator('.lucide.lucide-x.h-4.w-4').click()
        await expect(page.getByText('Dine-In')).toHaveText('Dine-In');
        let subTotal = await page.locator("//div[@class='flex justify-between']//span[text()='Subtotal']//following-sibling::span").textContent();
        let Tax = await page.locator("//div[@class='flex justify-between']//span[text()='Tax (']//following-sibling::span").textContent();
        let total = await page.locator("//div[@class='flex justify-between border-t pt-2 text-lg font-bold']//span[text()='Total']//following-sibling::span").textContent();

        subTotal = Number(subTotal.split('₹')[1]);
        Tax = Number(Tax.split('₹')[1]);
        total = Number(total.split('₹')[1]);
        let total1 = subTotal + Tax;
        console.log(total1);
        await expect(page.locator("//div[@class='flex justify-between border-t pt-2 text-lg font-bold']//span[text()='Total']//following-sibling::span")).toContainText(total1.toString())
        await page.getByRole('combobox').click();
        const options = page.getByRole('option')
        await expect(options).toHaveCount(3);
        const texts = await options.allTextContents();
        expect(texts).toEqual(['Cash', 'UPI', 'Card']);
        await page.getByRole('option', { name: 'Cash' }).click()
        await page.getByText('Complete Payment').click()
        await page.locator('//button[text()="Confirm Payment"]').click()
        await expect(page.getByText('Paid')).toHaveText('Paid')
        await expect(page.getByText('Print Bill')).toHaveText('Print Bill')
        await expect(page.locator('.flex.items-center.justify-between span').last()).toHaveText('CASH')
        await page.getByText('Logout').click()
     })


     test('counter order flow ',async({page})=>{
        page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address_b)
        await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await page.getByText('Take Counter Order').click()
        await page.getByText('Dine-In').click()
        await page.getByRole('option',{name:'Takeaway'}).click()
        await page.locator('#counter-customer-name').fill('sudarshan')
        await page.locator('#counter-phone').fill('8904356647')
        // increase quantity first
       await page.getByRole('button', { name: '+' }).click();

// now button becomes enabled
       await expect(page.getByRole('button', { name: 'Add to Order' })).toBeEnabled();

// click it
await page.getByRole('button', { name: 'Add to Order' }).click();
const orderBtn = page.locator('.sticky').getByRole('button', { name: 'Order' });
await orderBtn.click();
const counterOrders = await page.locator('div.text-card-foreground').filter({hasText: 'Counter Orders'});
const orderName = await counterOrders.locator('.items-center .font-semibold.tracking-tight').textContent();

// await page.pause();
// await page.getByRole('button', { name: 'Close' }).click();
await page.getByText('Logout').click()

page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address_k)
        console.log(email_address_k+' kitchen staff email')
        await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await expect(page.locator('//h1[text()="Kitchen Dashboard"]//following-sibling::p[text()="Welcome, "]')).toContainText('Welcome, '+k_staff_name);
        await expect(page.locator('//p[text()="Tables In Queue"]//following-sibling::p')).toHaveText('1')
        await expect(page.locator('.font-semibold.tracking-tight.text-xl')).toHaveText(orderName)
        await expect(page.locator('.rounded-2xl.px-4.py-2.text-2xl.font-black.leading-none.shadow-sm.bg-red-100.text-red-700')).toHaveText('TOKEN #1')
        await expect(page.locator('.text-2xl.font-bold.leading-tight.text-foreground')).toHaveText('2x Margherita')
        await expect(page.getByText('New Order')).toHaveText('New Order')
       
        // order_id  = await page.locator('.text-base.font-semibold').textContent()
        await page.locator("[data-testid*=accept-order]").click();
        await page.locator("[data-testid*=mark-prepared]").click();
        await expect(page.getByText('Ready for billing')).toHaveText('Ready for billing')
        page.goto('http://localhost:3000/login')
        await page.getByPlaceholder('admin@restaurant.com').fill(email_address_b)
        console.log(email_address_b+' billing staff email')
        await page.locator('#password').fill('1234')
        await page.locator('//button[text()="Sign In"]').click()
        await expect(page.locator('//h1[text()="Billing Counter"]//following-sibling::p[text()="Welcome, "]')).toContainText('Welcome, '+b_staff_name);
        // await expect(page.locator('//p[@class ="text-xs text-muted-foreground"]//preceding-sibling::p')).toHaveText(order_id)
      //  await expect(page.locator('//div[@class= "font-semibold tracking-tight text-lg"]')).toHaveText(orderName)
        // await expect(page.getByText('Takeaway')).toHaveText('Takeaway')
        // await page.getByText('Edit').click()
        // await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').first().click()
        // await page.locator('//p[text()="Margherita"]//following-sibling::p//parent::div//following-sibling::button//parent::div//following-sibling::div//button').last().click()
        // await page.getByText('Save Order Changes').click()
        // await page.locator('.lucide.lucide-x.h-4.w-4').click()
        // await expect(page.getByText('Dine-In')).toHaveText('Dine-In');
        let subTotal = await page.locator("//div[@class='flex justify-between']//span[text()='Subtotal']//following-sibling::span").textContent();
        let Tax = await page.locator("//div[@class='flex justify-between']//span[text()='Tax (5%)']//following-sibling::span").textContent();
        let total = await page.locator("//div[@class='flex justify-between border-t pt-2 text-lg font-bold']//span[text()='Total']//following-sibling::span").textContent();

        subTotal = Number(subTotal.split('₹')[1]);
        Tax = Number(Tax.split('₹')[1]);
        total = Number(total.split('₹')[1]);
        let total1 = subTotal + Tax;
        console.log(total1);
        await expect(page.locator("//div[@class='flex justify-between border-t pt-2 text-lg font-bold']//span[text()='Total']//following-sibling::span")).toContainText(total1.toString())
        await page.getByRole('combobox').click();
        const options = page.getByRole('option')
        await expect(options).toHaveCount(3);
        const texts = await options.allTextContents();
        expect(texts).toEqual(['Cash', 'UPI', 'Card']);
        await page.getByRole('option', { name: 'UPI' }).click()
        await page.getByText('Complete Payment').click()
        await page.locator('//button[text()="Confirm Payment"]').click()
        await expect(page.locator('.flex.items-center.justify-between span').last()).toHaveText('CASH')
        await page.getByText('Logout').click()

       
     })


});