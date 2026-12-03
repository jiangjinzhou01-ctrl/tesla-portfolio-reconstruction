import {test,expect} from '@playwright/test'
test('home hero, navigation, and mobile layout',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/')
 await expect(page.locator('.hero-copy h1')).toBeVisible()
 await page.getByRole('button',{name:'Menu'}).click()
 await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeVisible()
 await page.getByRole('button',{name:'Vehicles',exact:true}).click()
 await expect(page.getByRole('heading',{name:'Vehicles',exact:true})).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toHaveCount(0)
})
test('configurator selections update image and summary',async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.goto('/design/model3')
 await page.getByRole('button',{name:/Model 3 Performance/}).click()
 await page.getByRole('button',{name:'Ultra Red'}).click()
 await expect(page.locator('.build-image')).toHaveAttribute('src',/model3-red-sport/)
 await page.getByRole('button',{name:'Review Design'}).click()
 await expect(page.getByRole('dialog')).toContainText('Simulated prices')
 await page.getByRole('button',{name:'Save Design'}).click()
 await expect(page.getByRole('dialog')).toContainText('Design Saved')
})
test('all content routes load and do not overflow at mobile width',async({page})=>{
 const routes=['/model3','/modely','/models','/modelx','/cybertruck','/roadster','/fsd','/charging','/energy','/powerwall','/megapack']
 await page.setViewportSize({width:390,height:844})
 for(const path of routes){await page.goto(path);await expect(page.locator('main')).toBeVisible();expect(await page.locator('body').evaluate(el=>el.scrollWidth<=innerWidth)).toBeTruthy()}
})
